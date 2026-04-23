import json

file_path = "C:/Users/adnaa/.gemini/antigravity/scratch/Spectre-ui/Spectre/spectre_project/resources/data.json"

with open(file_path, "r", encoding="utf-8") as f:
    data = json.load(f)

new_sites = {
    "TradingView": {
        "errorType": "status_code",
        "url": "https://www.tradingview.com/u/{}/",
        "urlMain": "https://www.tradingview.com/",
        "username_claimed": "tradingview"
    },
    "Pinterest": {
        "errorType": "status_code",
        "url": "https://www.pinterest.com/{}/",
        "urlMain": "https://www.pinterest.com/",
        "username_claimed": "pinterest"
    },
    "Quora": {
        "errorType": "status_code",
        "url": "https://www.quora.com/profile/{}",
        "urlMain": "https://www.quora.com/",
        "username_claimed": "adam-d-angelo"
    },
    "Figma": {
        "errorType": "status_code",
        "url": "https://www.figma.com/@{}",
        "urlMain": "https://www.figma.com/",
        "username_claimed": "figma"
    },
    "Robinhood": {
        "errorType": "status_code",
        "url": "https://robinhood.com/us/en/profile/{}/",
        "urlMain": "https://robinhood.com/",
        "username_claimed": "robinhood"
    },
    "Revolut": {
        "errorType": "status_code",
        "url": "https://revolut.me/{}",
        "urlMain": "https://revolut.com/",
        "username_claimed": "revolut"
    },
    "Stripe": {
        "errorType": "status_code",
        "url": "https://stripe.com/{}",
        "urlMain": "https://stripe.com/",
        "username_claimed": "stripe"
    },
    "Glassdoor": {
        "errorType": "status_code",
        "url": "https://www.glassdoor.com/member/profile/index.htm?memberId={}",
        "urlMain": "https://www.glassdoor.com/",
        "username_claimed": "1"
    },
    "BeReal": {
        "errorType": "status_code",
        "url": "https://bereal.com/{}",
        "urlMain": "https://bereal.com/",
        "username_claimed": "bereal"
    },
    "Lemon8": {
        "errorType": "status_code",
        "url": "https://www.lemon8-app.com/{}",
        "urlMain": "https://www.lemon8-app.com/",
        "username_claimed": "lemon8"
    }
}

count = 0
for site, info in new_sites.items():
    if site not in data:
        data[site] = info
        count += 1

with open(file_path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2, sort_keys=True)

print(f"Successfully added {count} new sites across multiple categories.")
