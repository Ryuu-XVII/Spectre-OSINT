import asyncio
import sys

if sys.platform == "win32":
    # Required for subprocess support on Windows
    asyncio.set_event_loop_policy(asyncio.WindowsProactorEventLoopPolicy())

import os
import json
import httpx
from bs4 import BeautifulSoup
from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

# Ensure the root Spectre directory is in the path so we can import 'spectre_project'
# The structure is: /Specter-OSINT/specter-api/server.py and /Specter-OSINT/Spectre/spectre_project
base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
Spectre_path = os.path.join(base_dir, "Spectre")
if Spectre_path not in sys.path:
    sys.path.append(Spectre_path)

app = FastAPI(title="Specter API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

async def fetch_intel(url: str):
    """Fetches Open Graph metadata (bio and profile photo) from a URL."""
    try:
        async with httpx.AsyncClient(timeout=3.0, follow_redirects=True, headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36"
        }) as client:
            # Fetch the page
            response = await client.get(url)
            if response.status_code != 200:
                return None
            
            soup = BeautifulSoup(response.text, 'html.parser')
            
            intel = {
                "bio": "",
                "image": ""
            }
            
            # Try to find description (Bio)
            desc_tag = (
                soup.find("meta", property="og:description") or 
                soup.find("meta", name="description") or
                soup.find("meta", property="twitter:description")
            )
            if desc_tag:
                intel["bio"] = desc_tag.get("content", "").strip()
            
            # Try to find profile picture
            img_tag = (
                soup.find("meta", property="og:image") or 
                soup.find("meta", property="twitter:image")
            )
            if img_tag:
                intel["image"] = img_tag.get("content", "").strip()
                
            return intel
    except Exception as e:
        # Don't let intel failures crash the search
        return None

@app.get("/api/intel/visual-pivot")
async def visual_pivot(url: str):
    """Generates visual search pivot URLs for multiple engines."""
    # Encode the image URL for the different engines
    from urllib.parse import quote_plus
    encoded_url = quote_plus(url)
    
    return {
        "google": f"https://lens.google.com/uploadbyurl?url={encoded_url}",
        "yandex": f"https://yandex.com/images/search?rpt=imageview&url={encoded_url}",
        "bing": f"https://www.bing.com/images/searchbyimage?cbir=sbi&imgurl={encoded_url}",
        "tineye": f"https://tineye.com/search?url={encoded_url}"
    }

@app.get("/api/search/{username}")
async def search_username(username: str, timeout: int = 5, nsfw: bool = False, intel: bool = True):
    async def event_generator():
        env = os.environ.copy()
        
        # Add the Spectre directory to PYTHONPATH so the subprocess can find the module
        if "PYTHONPATH" in env:
            env["PYTHONPATH"] = f"{Spectre_path}{os.pathsep}{env['PYTHONPATH']}"
        else:
            env["PYTHONPATH"] = Spectre_path

        python_exe = sys.executable
        
        # Run Spectre via the current venv's python with unbuffered output (-u)
        cmd = [python_exe, "-u", "-m", "spectre_project", username, "--timeout", str(timeout), "--print-found", "--no-color"]
        if nsfw:
            cmd.append("--nsfw")
        
        try:
            print(f"[DEBUG] Spawning: {' '.join(cmd)}")
            print(f"[DEBUG] PYTHONPATH: {env.get('PYTHONPATH')}")
            proc = await asyncio.create_subprocess_exec(
                *cmd,
                stdout=asyncio.subprocess.PIPE,
                stderr=asyncio.subprocess.STDOUT,
                env=env
            )
            print(f"[DEBUG] Process spawned with PID {proc.pid}")
            
            while True:
                line = await proc.stdout.readline()
                if not line:
                    break
                line_str = line.decode('utf-8', errors='replace').strip()
                if line_str:
                    # Capture common Spectre errors to help debugging
                    if "ModuleNotFoundError" in line_str or "Error:" in line_str:
                        yield f"data: [STREAM ERROR] {line_str}\n\n"
                        continue

                    # If a platform is found, try to enrich it with intel
                    if line_str.startswith("[+]") and intel:
                        cleaned = line_str.replace('[+]', '').strip()
                        split_index = cleaned.find(':')
                        if split_index > -1:
                            platform = cleaned[:split_index].strip()
                            url = cleaned[split_index + 1:].strip()
                            
                            meta = await fetch_intel(url)
                            if meta:
                                enriched_data = {
                                    "platform": platform,
                                    "url": url,
                                    "intel": meta
                                }
                                yield f"data: INTEL:{json.dumps(enriched_data)}\n\n"
                                continue

                    yield f"data: {line_str}\n\n"
            
            await proc.wait()
        except Exception as e:
            import traceback
            traceback.print_exc()
            yield f"data: [INTERNAL ERROR] {str(e)}\n\n"
        finally:
            yield f"data: [DONE]\n\n"

    return StreamingResponse(event_generator(), media_type="text/event-stream")

if __name__ == "__main__":
    import sys
    if sys.platform == "win32":
        asyncio.set_event_loop_policy(asyncio.WindowsProactorEventLoopPolicy())
    uvicorn.run("server:app", host="127.0.0.1", port=8000, reload=False)
