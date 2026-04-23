import json

file_path = "C:/Users/adnaa/.gemini/antigravity/scratch/Spectre-ui/Spectre/spectre_project/resources/data.json"

with open(file_path, "r", encoding="utf-8") as f:
    data = json.load(f)

new_sites = {
    "Fiverr": {
        "errorType": "status_code",
        "url": "https://www.fiverr.com/{}",
        "urlMain": "https://www.fiverr.com/",
        "username_claimed": "fiverr"
    },
    "Upwork": {
        "errorType": "status_code",
        "url": "https://www.upwork.com/freelancers/~{}",
        "urlMain": "https://www.upwork.com/",
        "username_claimed": "01b2a9a8"
    },
    "SoundCloud": {
        "errorType": "status_code",
        "url": "https://soundcloud.com/{}",
        "urlMain": "https://soundcloud.com/",
        "username_claimed": "soundcloud"
    },
    "CoinMarketCap": {
        "errorType": "status_code",
        "url": "https://coinmarketcap.com/community/profile/{}",
        "urlMain": "https://coinmarketcap.com/",
        "username_claimed": "coinmarketcap"
    },
    "BitcoinTalk": {
        "errorType": "message",
        "errorMsg": "An Error Has Occurred",
        "url": "https://bitcointalk.org/index.php?action=profile;u={}",
        "urlMain": "https://bitcointalk.org/",
        "username_claimed": "satoshi"
    },
    "Medium": {
        "errorType": "status_code",
        "url": "https://medium.com/@{}",
        "urlMain": "https://medium.com/",
        "username_claimed": "ev"
    },
    "Wattpad": {
        "errorType": "status_code",
        "url": "https://www.wattpad.com/user/{}",
        "urlMain": "https://www.wattpad.com/",
        "username_claimed": "wattpad"
    },
    "OpenSea": {
        "errorType": "status_code",
        "url": "https://opensea.io/{}",
        "urlMain": "https://opensea.io/",
        "username_claimed": "opensea"
    }
}

count = 0
for site, info in new_sites.items():
    if site not in data:
        data[site] = info
        count += 1

with open(file_path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2, sort_keys=True)

print(f"Successfully added {count} new miscellaneous sites to data.json")
