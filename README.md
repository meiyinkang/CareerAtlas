# CareerAtlas

**Explore what AI means for your work, what people earn and how employment is changing.**

[**Open the live application**](https://careeratlas.kangmy-cs.workers.dev/) · [Report a data issue](https://github.com/meiyinkang/CareerAtlas/issues/new/choose) · [Contribute](CONTRIBUTING.md)

Open-source beta **v0.10.0** · [MIT software](LICENSE) · [Data licenses and attribution](NOTICE.md)

## Why I built it

CareerAtlas started with a viral “How cooked is your job?” chart and a desire to check the evidence behind it. I built this first version with AI coding assistance during a family holiday, largely by dictating to my phone.

I work in cybersecurity and am especially interested in the intersection of cybersecurity, AI and data. That background shapes the career examples, search shortcuts and practical guidance. I welcome corrections and perspectives from other professions.

## Explore your career

| [Try it live](https://careeratlas.kangmy-cs.workers.dev/) | What you can explore |
| --- | --- |
| [US information security analyst](https://careeratlas.kangmy-cs.workers.dev/#us/15-1212) | Occupational salary, job growth projections and AI task overlap |
| [US software developers](https://careeratlas.kangmy-cs.workers.dev/#us/15-1252) | Compare demand and AI overlap with another technology career |
| [Germany: cybersecurity and related roles](https://careeratlas.kangmy-cs.workers.dev/#eu/2529//DE) | Local pay reference and historical employment in the wider field |
| [Spain: cybersecurity and related roles](https://careeratlas.kangmy-cs.workers.dev/#eu/2529//ES) | See how a broad salary group applies to a particular occupation |

Search by job title, compare roles, explore task examples and career paths, and download a shareable summary. The site runs in your browser without an account or API key.

## Why AI exposure is only part of the picture

![Five US occupations compared on AI task overlap, wages and employment projections](docs/comparison.png)

Data entry workers and software developers both rank high on AI task overlap. US employment projections for 2025–35 differ substantially, at −25.5% and +10.2% respectively. These projections reflect many factors. They cannot establish how many jobs AI will replace.

## Data coverage and limitations

| Measure | United States | European Union |
| --- | --- | --- |
| Coverage | 779 occupations | 427 occupational groups, all 27 member countries plus EU aggregate |
| AI measure | Microsoft Copilot task overlap, relative ranking | ILO potential exposure to generative AI |
| Employment | BLS projections 2025–35 and 726 historical comparisons | Eurostat field-level change, 2022–25 where usable |
| Pay | BLS 2025 occupational median | Eurostat broad 2022 averages, plus national references in five countries |

The national pay tables vary in depth. Spain's 366 matches share just 14 pay groups. Germany has five matched groups. No employment trends pass the current filters for France, Denmark or Bulgaria.

AI measures differ across markets. Salaries usually combine seniority levels and may cover a wider occupation. Neither the AI score nor employment trends can predict personal job loss.

[Country coverage](COVERAGE.md) · [Methodology](DATA.md) · [Source credits and licenses](dist/credits.txt)

## Contribute

Try your own profession. If something seems wrong, share the country, occupation, reference year and a public source. No coding is needed.

- [Suggest a correction or new source](https://github.com/meiyinkang/CareerAtlas/issues/new/choose)
- [Read the contribution guide](CONTRIBUTING.md)
- [Browse open issues](https://github.com/meiyinkang/CareerAtlas/issues)
- [Report a security vulnerability privately](SECURITY.md)

Please do not share personal salary slips, employer records or other private information. Contributions from people outside technology are especially welcome.

## Development

Clone the repository and run the local static server with Python 3.11+. The hosted site is available above and requires no installation.

```bash
git clone https://github.com/meiyinkang/CareerAtlas.git
cd CareerAtlas
python3 qa/serve.py
```

For local development only, open `http://127.0.0.1:8080/` on the machine running the server.

The release is static HTML, CSS, JavaScript and JSON. There is no application backend, third-party runtime script or analytics in the application. Hosting request logs may still exist. Downloaded reports may contain personal answers.

Run the checks after changing code or data. Python 3.11+ and Node.js are required.

```bash
python3 build.py
python3 qa/coverage.py --check
python3 qa/verify.py
python3 qa/serve.py --verify
```

[Maintenance](docs/MAINTENANCE.md) · [Release policy](docs/PUBLISHING.md) · [Changelog](CHANGELOG.md)

## License

Original software is [MIT licensed](LICENSE). Upstream data retain their own [reuse terms and attribution requirements](NOTICE.md). No source publisher endorses CareerAtlas.
