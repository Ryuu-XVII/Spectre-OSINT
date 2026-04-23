import json
import os

file_path = "C:/Users/adnaa/.gemini/antigravity/scratch/Spectre-ui/Spectre/spectre_project/resources/data.json"

with open(file_path, "r", encoding="utf-8") as f:
    data = json.load(f)

new_sites = {
    "Pornhub": {
        "errorType": "status_code",
        "url": "https://www.pornhub.com/users/{}",
        "urlMain": "https://www.pornhub.com/",
        "username_claimed": "pornhub",
        "isNSFW": True
    },
    "XVideos": {
        "errorType": "status_code",
        "url": "https://www.xvideos.com/profiles/{}",
        "urlMain": "https://www.xvideos.com/",
        "username_claimed": "xvideos",
        "isNSFW": True
    },
    "SpankBang": {
        "errorType": "status_code",
        "url": "https://spankbang.com/profile/{}",
        "urlMain": "https://spankbang.com/",
        "username_claimed": "spankbang",
        "isNSFW": True
    },
    "EroMe": {
        "errorType": "status_code",
        "url": "https://www.erome.com/{}",
        "urlMain": "https://www.erome.com/",
        "username_claimed": "erome",
        "isNSFW": True
    },
    "Rule34": {
        "errorType": "message",
        "errorMsg": "No such user.",
        "url": "https://rule34.xxx/index.php?page=account&s=profile&uname={}",
        "urlMain": "https://rule34.xxx/",
        "username_claimed": "admin",
        "isNSFW": True
    },
    "Threads": {
        "errorType": "status_code",
        "url": "https://www.threads.net/@{}",
        "urlMain": "https://www.threads.net/",
        "username_claimed": "zuck"
    },
    "Substack": {
        "errorType": "status_code",
        "url": "https://{}.substack.com/",
        "urlMain": "https://substack.com/",
        "username_claimed": "read"
    },
    "Rumble": {
        "errorType": "status_code",
        "url": "https://rumble.com/user/{}",
        "urlMain": "https://rumble.com/",
        "username_claimed": "rumble"
    },
    "Truth Social": {
        "errorType": "status_code",
        "url": "https://truthsocial.com/@{}",
        "urlMain": "https://truthsocial.com/",
        "username_claimed": "truthsocial"
    },
    "Kick": {
        "errorType": "status_code",
        "url": "https://kick.com/{}",
        "urlMain": "https://kick.com/",
        "username_claimed": "kick"
    }
}

count = 0
for site, info in new_sites.items():
    if site not in data:
        data[site] = info
        count += 1

with open(file_path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2, sort_keys=True)

print(f"Successfully added {count} new sites to data.json")
