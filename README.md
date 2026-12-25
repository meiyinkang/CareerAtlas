# CareerAtlas

**0.10.0 · Open-source beta · [MIT software](LICENSE) · [Data terms](NOTICE.md)**

What changes when AI can help with parts of your job? Search an occupation, check pay and employment, then look at the tasks behind the headline. Built by MeiYin Kang with AI coding assistance.

![Five US occupations compared on AI task overlap, wages and employment projections](docs/comparison.png)

Data entry clerks and software developers both rank high on AI task overlap. US employment projections for 2025–35 go in opposite directions, down 25.5% and up 10.2% respectively. The forecasts cover many forces. They do not measure jobs lost to AI.

## Where the detail is

- **US** — 779 occupations with annual pay, projections and relative AI task overlap. Historical employment pairs cover 726.
- **EU** — 427 international categories across 27 member countries plus the EU aggregate. Country-level employment covers whole fields. Pay often comes from nine broad groups in 2022. Five countries have supplementary national tables. Spain’s 366 matches represent 14 pay groups. Germany has five matches.
- **Bias** — I work in cybersecurity. Examples, search terms and practical advice favor cybersecurity, AI, software, data and IT. The statistics generally combine seniority levels. A specialist alias is a route to a wider occupation.

[Coverage by country](COVERAGE.md) · [How to interpret the data](DATA.md) · [Release review](docs/REVIEW.md)

## Try it locally

Use Python 3.11+ from the repository root. No dependency installation, API key, account or model calls are needed.

    python3 qa/serve.py

Open [the app](http://127.0.0.1:8080/), [US information security](http://127.0.0.1:8080/#us/15-1212) or [a related German group](http://127.0.0.1:8080/#eu/2529//DE). Use HTTP because the browser loads local JSON. The app has no analytics. Your hosting provider can log requests. Reports you download can contain personal answers.

## Help improve one job

Try your occupation. If a number looks off, share the country, job title, year and public source in an issue. A correction from a nurse, electrician, teacher or payroll specialist is as welcome as a code change. Please leave personal salary slips and employer details out.

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Hosting and releases](docs/RELEASE.md) · [Changelog](CHANGELOG.md)
