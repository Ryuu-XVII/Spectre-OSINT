<p align="center">
  <br>
  <a href="https://Spectre-project.github.io/" target="_blank"><img src="images/Spectre-logo.png" alt="Spectre"/></a>
  <br>
  <span>Hunt down social media accounts by username across <a href="https://Spectreproject.xyz/sites">400+ social networks</a></span>
  <br>
</p>

<p align="center">
  <a href="https://Spectreproject.xyz/installation">Installation</a>
  &nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp;
  <a href="https://Spectreproject.xyz/usage">Usage</a>
  &nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp;
  <a href="https://Spectreproject.xyz/contribute">Contributing</a>
</p>

<p align="center">
<img width="70%" height="70%" src="images/demo.png" alt="demo"/>
</p>


## Installation

> [!WARNING]  
> Packages for ParrotOS and Ubuntu 24.04, maintained by a third party, appear to be __broken__.  
> Users of these systems should defer to pipx/pip or Docker.

| Method | Notes |
| - | - |
| `pipx install Spectre-project` | `pip` may be used in place of `pipx` |
| `docker run -it --rm Spectre/Spectre` |
| `dnf install Spectre-project` | |

Community-maintained packages are available for Debian (>= 13), Ubuntu (>= 22.10), Homebrew, Kali, and BlackArch. These packages are not directly supported or maintained by the Spectre Project.

See all alternative installation methods [here](https://Spectreproject.xyz/installation)

## General usage

To search for only one user:
```bash
Spectre user123
```

To search for more than one user:
```bash
Spectre user1 user2 user3
```

Accounts found will be stored in an individual text file with the corresponding username (e.g ```user123.txt```).

```console
$ Spectre --help
usage: Spectre [-h] [--version] [--verbose] [--folderoutput FOLDEROUTPUT]
                [--output OUTPUT] [--tor] [--unique-tor] [--csv] [--xlsx]
                [--site SITE_NAME] [--proxy PROXY_URL] [--json JSON_FILE]
                [--timeout TIMEOUT] [--print-all] [--print-found] [--no-color]
                [--browse] [--local] [--nsfw]
                USERNAMES [USERNAMES ...]

Spectre: Find Usernames Across Social Networks (Version 0.14.3)

positional arguments:
  USERNAMES             One or more usernames to check with social networks.
                        Check similar usernames using {?} (replace to '_', '-', '.').

optional arguments:
  -h, --help            show this help message and exit
  --version             Display version information and dependencies.
  --verbose, -v, -d, --debug
                        Display extra debugging information and metrics.
  --folderoutput FOLDEROUTPUT, -fo FOLDEROUTPUT
                        If using multiple usernames, the output of the results will be
                        saved to this folder.
  --output OUTPUT, -o OUTPUT
                        If using single username, the output of the result will be saved
                        to this file.
  --tor, -t             Make requests over Tor; increases runtime; requires Tor to be
                        installed and in system path.
  --unique-tor, -u      Make requests over Tor with new Tor circuit after each request;
                        increases runtime; requires Tor to be installed and in system
                        path.
  --csv                 Create Comma-Separated Values (CSV) File.
  --xlsx                Create the standard file for the modern Microsoft Excel
                        spreadsheet (xlsx).
  --site SITE_NAME      Limit analysis to just the listed sites. Add multiple options to
                        specify more than one site.
  --proxy PROXY_URL, -p PROXY_URL
                        Make requests over a proxy. e.g. socks5://127.0.0.1:1080
  --json JSON_FILE, -j JSON_FILE
                        Load data from a JSON file or an online, valid, JSON file.
  --timeout TIMEOUT     Time (in seconds) to wait for response to requests (Default: 60)
  --print-all           Output sites where the username was not found.
  --print-found         Output sites where the username was found.
  --no-color            Don't color terminal output
  --browse, -b          Browse to all results on default browser.
  --local, -l           Force the use of the local data.json file.
  --nsfw                Include checking of NSFW sites from default list.
```
## Apify Actor Usage [![Spectre Actor](https://apify.com/actor-badge?actor=netmilk/Spectre)](https://apify.com/netmilk/Spectre?fpr=Spectre)

<a href="https://apify.com/netmilk/Spectre?fpr=Spectre"><img src="https://apify.com/ext/run-on-apify.png" alt="Run Spectre Actor on Apify" width="176" height="39" /></a>

You can run Spectre in the cloud without installation using the [Spectre Actor](https://apify.com/netmilk/Spectre?fpr=Spectre) on [Apify](https://apify.com?fpr=Spectre) free of charge.

``` bash
$ echo '{"usernames":["user123"]}' | apify call -so netmilk/Spectre
[{
  "username": "user123",
  "links": [
    "https://www.1337x.to/user/user123/",
    ...
  ]
}]
```

Read more about the [Spectre Actor](../.actor/README.md), including how to use it programmatically via the Apify [API](https://apify.com/netmilk/Spectre/api?fpr=Spectre), [CLI](https://docs.apify.com/cli/?fpr=Spectre) and [JS/TS and Python SDKs](https://docs.apify.com/sdk?fpr=Spectre).

## Credits

Thank you to everyone who has contributed to Spectre! ❤️

<a href="https://github.com/Spectre-project/Spectre/graphs/contributors">
  <img src="https://contrib.rocks/image?&columns=25&max=10000&&repo=Spectre-project/Spectre" alt="contributors"/>
</a>

## Star History

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Spectre-project/Spectre&type=Date&theme=dark" />
  <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=Spectre-project/Spectre&type=Date" />
  <img alt="Spectre Project Star History Chart" src="https://api.star-history.com/svg?repos=Spectre-project/Spectre&type=Date" />
</picture>

## License

MIT © Spectre Project<br/>
Original Creator - [Siddharth Dushantha](https://github.com/sdushantha)

<!-- Reference Links -->

[ext_pypi]: https://pypi.org/project/Spectre-project/
[ext_brew]: https://formulae.brew.sh/formula/Spectre
