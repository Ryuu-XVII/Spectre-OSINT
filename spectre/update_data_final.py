import json

file_path = "C:/Users/adnaa/.gemini/antigravity/scratch/Spectre-ui/Spectre/spectre_project/resources/data.json"

with open(file_path, "r", encoding="utf-8") as f:
    data = json.load(f)

new_sites = {
    "Airbnb": {
        "errorType": "status_code",
        "url": "https://www.airbnb.com/users/show/{}",
        "urlMain": "https://www.airbnb.com/",
        "username_claimed": "1"
    },
    "TripAdvisor": {
        "errorType": "status_code",
        "url": "https://www.tripadvisor.com/Profile/{}",
        "urlMain": "https://www.tripadvisor.com/",
        "username_claimed": "tripadvisor"
    },
    "Strava": {
        "errorType": "status_code",
        "url": "https://www.strava.com/athletes/{}",
        "urlMain": "https://www.strava.com/",
        "username_claimed": "strava"
    },
    "Nike": {
        "errorType": "status_code",
        "url": "https://www.nike.com/t/{}",
        "urlMain": "https://www.nike.com/",
        "username_claimed": "nike"
    },
    "Skype": {
        "errorType": "status_code",
        "url": "https://secure.skype.com/portal/profile/{}",
        "urlMain": "https://www.skype.com/",
        "username_claimed": "echo123"
    },
    "Vimeo": {
        "errorType": "status_code",
        "url": "https://vimeo.com/{}",
        "urlMain": "https://vimeo.com/",
        "username_claimed": "vimeo"
    }
}

count = 0
for site, info in new_sites.items():
    if site not in data:
        data[site] = info
        count += 1

with open(file_path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2, sort_keys=True)

print(f"Successfully added {count} final targeted sites.")
