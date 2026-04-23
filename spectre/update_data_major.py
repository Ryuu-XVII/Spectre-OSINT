import json

file_path = "C:/Users/adnaa/.gemini/antigravity/scratch/Spectre-ui/Spectre/spectre_project/resources/data.json"

with open(file_path, "r", encoding="utf-8") as f:
    data = json.load(f)

new_sites = {
    "Instagram": {
        "errorType": "status_code",
        "url": "https://www.instagram.com/{}/",
        "urlMain": "https://www.instagram.com/",
        "username_claimed": "instagram"
    },
    "Twitter": {
        "errorType": "status_code",
        "url": "https://twitter.com/{}",
        "urlMain": "https://twitter.com/",
        "username_claimed": "twitter"
    },
    "Facebook": {
        "errorType": "status_code",
        "url": "https://www.facebook.com/{}",
        "urlMain": "https://www.facebook.com/",
        "username_claimed": "zuck"
    },
    "OnlyFans": {
        "errorType": "status_code",
        "url": "https://onlyfans.com/{}",
        "urlMain": "https://onlyfans.com/",
        "username_claimed": "onlyfans",
        "isNSFW": True
    },
    "Fansly": {
        "errorType": "status_code",
        "url": "https://fansly.com/{}",
        "urlMain": "https://fansly.com/",
        "username_claimed": "fansly",
        "isNSFW": True
    },
    "Patreon": {
        "errorType": "status_code",
        "url": "https://www.patreon.com/{}",
        "urlMain": "https://www.patreon.com/",
        "username_claimed": "patreon"
    }
}

count = 0
for site, info in new_sites.items():
    if site not in data:
        data[site] = info
        count += 1

with open(file_path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2, sort_keys=True)

print(f"Successfully added {count} major social/NSFW sites to data.json")
