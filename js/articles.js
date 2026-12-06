/**
 * Think Tech Daily — Editorial Articles Dataset & Shared Helpers
 */
(function (global) {
  'use strict';

  var IS_ARTICLE_SUBDIR = /\/articles\/[^/]+$/.test(global.location.pathname || '');
  var BASE_PREFIX = IS_ARTICLE_SUBDIR ? '../' : '';

  const CATEGORIES = [
    {
      id: 'artificial-intelligence',
      name: 'Artificial Intelligence',
      shortName: 'AI',
      icon: 'cpu',
      description: 'Foundation models, neural silicon, agentic workflows, and machine intelligence.'
    },
    {
      id: 'software',
      name: 'Software & Applications',
      shortName: 'Software',
      icon: 'layers',
      description: 'Systems engineering, n8n workflows, Paperless-ngx, Coolify builds, and cloud platforms.'
    },
    {
      id: 'gadgets',
      name: 'Gadgets & Technology',
      shortName: 'Gadgets',
      icon: 'smartphone',
      description: 'Industrial design reviews, wearable hardware, silicon benchmarks, and devices.'
    },
    {
      id: 'cybersecurity',
      name: 'Cybersecurity',
      shortName: 'Security',
      icon: 'shield-check',
      description: 'Docker UFW firewalls, OAuth lifecycle, encrypted credentials, and threat hardening.'
    },
    {
      id: 'web-development',
      name: 'Web Development',
      shortName: 'Web Dev',
      icon: 'code-2',
      description: 'Webhooks, reverse proxies, Traefik routing, Cloudflare timeouts, and network debugging.'
    },
    {
      id: 'future-technology',
      name: 'Future Technology',
      shortName: 'Future Tech',
      icon: 'sparkles',
      description: 'Quantum processors, robotics, clean compute infrastructure, and frontier research.'
    },
    {
      id: 'tech-news',
      name: 'Tech News',
      shortName: 'Tech News',
      icon: 'newspaper',
      description: 'Industry analysis, developer summits, policy shifts, and major announcements.'
    }
  ];

  const ARTICLES = [
  {
    "id": "art-01",
    "slug": "self-hosted-ai-on-consumer-hardware",
    "title": "Self-Hosted AI on Consumer Hardware: Practical Local Guide",
    "subtitle": "Run self-hosted AI on consumer hardware reliably. Learn how to size VRAM and unified memory, pick quantized models, and deploy Ollama with Open WebUI.",
    "excerpt": "Running capable language models at home no longer requires enterprise rack GPUs. With 4-bit quantization and unified memory architectures, modern gaming graphics cards and Apple Silicon Macs run fast, private AI assistants right on your desk—with zero per-token fees and complete control over your documents.",
    "description": "Run self-hosted AI on consumer hardware reliably. Learn how to size VRAM and unified memory, pick quantized models, and deploy Ollama with Open WebUI.",
    "keyword": "self-hosted AI on consumer hardware",
    "category": "artificial-intelligence",
    "categoryLabel": "Artificial Intelligence",
    "author": {
      "name": "Think Tech Editorial",
      "role": "AI & Local Compute Desk",
      "bio": "Practical guides on running local language models, GPU sizing, and private AI workflows."
    },
    "date": "2026-12-06",
    "displayDate": "Dec 6, 2026",
    "readingTime": "4 min read",
    "wordCount": 657,
    "image": "https://tse1.mm.bing.net/th?q=local%20AI%20GPU%20server%20desk%20hardware&w=948&h=548&c=7",
    "imageAlt": "Local AI GPU hardware setup for running self-hosted language models",
    "tags": [
      "Self-Hosted AI",
      "Ollama",
      "Local LLM"
    ],
    "toc": [
      {
        "id": "memory-bandwidth-and-vram-decide-everything",
        "title": "Memory Bandwidth and VRAM Decide Everything",
        "level": 2
      },
      {
        "id": "pick-the-right-quantization-level",
        "title": "Pick the Right Quantization Level",
        "level": 2
      },
      {
        "id": "clean-stack-ollama-open-webui",
        "title": "Clean Stack: Ollama + Open WebUI",
        "level": 2
      },
      {
        "id": "manage-heat-power-and-expectations",
        "title": "Manage Heat, Power, and Expectations",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "how-much-vram-do-i-need-to-run-a-useful-local-llm",
        "title": "How much VRAM do I need to run a useful local LLM?",
        "level": 3
      },
      {
        "id": "does-self-hosted-ai-require-an-internet-connection-after-setup",
        "title": "Does self-hosted AI require an internet connection after setup?",
        "level": 3
      },
      {
        "id": "should-i-buy-a-gpu-or-an-apple-silicon-mac-for-local-ai",
        "title": "Should I buy a GPU or an Apple Silicon Mac for local AI?",
        "level": 3
      }
    ],
    "faqs": [
      {
        "question": "How much VRAM do I need to run a useful local LLM?",
        "answer": "8 GB of VRAM runs fast 7B–8B models for summaries and everyday writing, while 16 GB to 24 GB unlocks 14B–32B models with noticeably stronger coding and reasoning accuracy."
      },
      {
        "question": "Does self-hosted AI require an internet connection after setup?",
        "answer": "No. Once you download the model weights and container images, inference, embeddings, and local document search run completely offline on your hardware."
      },
      {
        "question": "Should I buy a GPU or an Apple Silicon Mac for local AI?",
        "answer": "Choose an NVIDIA GPU (such as a used 24 GB RTX 3090) if you want maximum token generation speed and prompt-processing throughput. Choose a high-memory Apple Silicon Mac if you prefer near-silent operation, lower power draw, and running larger 32B–70B models in unified memory."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">Running capable language models at home no longer requires enterprise rack GPUs. With 4-bit quantization and unified memory architectures, modern gaming graphics cards and Apple Silicon Macs run fast, private AI assistants right on your desk—with zero per-token fees and complete control over your documents.</p>\n<h2 id=\"memory-bandwidth-and-vram-decide-everything\">Memory Bandwidth and VRAM Decide Everything</h2>\n<p>When running local LLMs, raw CPU clock speed matters far less than <strong>memory capacity</strong> and <strong>memory bandwidth</strong>. Every token generated requires reading the model’s active weights from memory.</p>\n<p>If a model fits completely inside GPU VRAM (or unified memory on Apple Silicon), responses stream at comfortable reading speed—often 35 to 90 tokens per second. Once a model spills over into slower system DDR4/DDR5 RAM over PCIe, speed drops sharply.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Consumer Hardware Tier</th><th>Usable AI Memory</th><th>Sweet-Spot Model Size (4-bit)</th><th>Typical Experience</th></tr></thead><tbody><tr><td>Entry GPU (RTX 3060 / 4060 Ti 12–16 GB)</td><td>12–16 GB VRAM</td><td>7B to 14B parameter models</td><td>Fast chat, coding help, summarization</td></tr><tr><td>Enthusiast GPU (RTX 3090 / 4090 24 GB)</td><td>24 GB VRAM</td><td>14B to 32B parameter models</td><td>Strong reasoning, RAG, longer context</td></tr><tr><td>Apple Silicon (M2/M3/M4 Pro or Max)</td><td>36–128 GB Unified</td><td>14B to 70B parameter models</td><td>Quiet, low-power, large context windows</td></tr><tr><td>CPU + System RAM Only</td><td>32–64 GB DDR5</td><td>3B to 8B parameter models</td><td>Slower generation; usable for background tasks</td></tr></tbody></table></div>\n<h2 id=\"pick-the-right-quantization-level\">Pick the Right Quantization Level</h2>\n<p>Raw 16-bit model weights consume huge amounts of memory—roughly 2 GB per billion parameters. <strong>Quantization</strong> compresses weights to 4-bit (<code>Q4_K_M</code>) or 5-bit (<code>Q5_K_M</code>) precision with very little loss in everyday quality.</p>\n<ul><li><strong><code>Q4_K_M</code>:</strong> The best default balance of speed, memory footprint, and accuracy for consumer GPUs.</li><li><strong><code>Q5_K_M</code> or <code>Q6_K</code>:</strong> Worth choosing if you have spare VRAM and work heavily on code or structured JSON extraction.</li><li><strong>Context length (<code>num_ctx</code>):</strong> Remember that expanding context from 4K to 32K tokens consumes several extra gigabytes of VRAM for the KV cache. Keep context sized to what the task actually needs.</li></ul>\n<h2 id=\"clean-stack-ollama-open-webui\">Clean Stack: Ollama + Open WebUI</h2>\n<p>For most self-hosters, combining <strong>Ollama</strong> (built on <code>llama.cpp</code>) with <strong>Open WebUI</strong> gives a polished ChatGPT-style interface over your local network in minutes:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Launch Ollama and Open WebUI with Docker</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\"># 1. Start Ollama API server (pull models such as qwen2.5:14b or llama3.1:8b)\nollama pull qwen2.5:14b\n\n# 2. Run Open WebUI connected to local Ollama\ndocker run -d -p 3000:8080 \\\n  --add-host=host.docker.internal:host-gateway \\\n  -v open-webui:/app/backend/data \\\n  --name open-webui \\\n  ghcr.io/open-webui/open-webui:main</code></pre></div>\n<p>Once running, keep Open WebUI bound to your local network or Tailscale VPN, upload private PDFs for local document Q&amp;A, and connect automation tools like n8n directly to Ollama’s local REST endpoint.</p>\n<h2 id=\"manage-heat-power-and-expectations\">Manage Heat, Power, and Expectations</h2>\n<p>Consumer GPUs running sustained inference draw 200 to 350 watts. Ensure good case airflow, limit background batch jobs during hot afternoons, and be honest about strengths: local 8B–32B models excel at drafting, private document search, code review, and structured extraction, while frontier reasoning tasks can still be routed selectively to cloud APIs when needed.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Self-hosted AI on consumer hardware is practical today when you match model size to your real VRAM or unified memory, rely on 4-bit GGUF quantization, and wrap Ollama in a private Open WebUI deployment.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"how-much-vram-do-i-need-to-run-a-useful-local-llm\">How much VRAM do I need to run a useful local LLM?</h3>\n<p>8 GB of VRAM runs fast 7B–8B models for summaries and everyday writing, while 16 GB to 24 GB unlocks 14B–32B models with noticeably stronger coding and reasoning accuracy.</p>\n<h3 id=\"does-self-hosted-ai-require-an-internet-connection-after-setup\">Does self-hosted AI require an internet connection after setup?</h3>\n<p>No. Once you download the model weights and container images, inference, embeddings, and local document search run completely offline on your hardware.</p>\n<h3 id=\"should-i-buy-a-gpu-or-an-apple-silicon-mac-for-local-ai\">Should I buy a GPU or an Apple Silicon Mac for local AI?</h3>\n<p>Choose an NVIDIA GPU (such as a used 24 GB RTX 3090) if you want maximum token generation speed and prompt-processing throughput. Choose a high-memory Apple Silicon Mac if you prefer near-silent operation, lower power draw, and running larger 32B–70B models in unified memory.</p>",
    "heroRole": "main",
    "trendingRank": 1
  },
  {
    "id": "art-02",
    "slug": "practical-self-hosting-for-non-developers",
    "title": "Practical Self-Hosting for Non-Developers: Start Safely Without Coding",
    "subtitle": "Learn practical self-hosting for non-developers: choose simple hardware, pick one-click app stores like CasaOS or Umbrel, set up backups, and stay secure.",
    "excerpt": "Self-hosting used to require comfort with Linux terminals, manual web server configs, and hand-written firewall rules. Today, practical self-hosting for non-developers looks much closer to installing apps on a smartphone or smart TV—provided you choose the right starting hardware, avoid risky router settings, and keep backups boring and automatic.",
    "description": "Learn practical self-hosting for non-developers: choose simple hardware, pick one-click app stores like CasaOS or Umbrel, set up backups, and stay secure.",
    "keyword": "practical self-hosting for non-developers",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Everyday Self-Hosting Desk",
      "bio": "Clear, non-intimidating guides for households and teams adopting self-hosted software."
    },
    "date": "2026-12-06",
    "displayDate": "Dec 6, 2026",
    "readingTime": "4 min read",
    "wordCount": 703,
    "image": "https://tse1.mm.bing.net/th?q=mini%20PC%20home%20server%20desk%20setup&w=948&h=548&c=7",
    "imageAlt": "Compact mini PC home server setup for practical self-hosting",
    "tags": [
      "Self-Hosting",
      "Homelab",
      "Privacy"
    ],
    "toc": [
      {
        "id": "why-non-developers-are-self-hosting-now",
        "title": "Why Non-Developers Are Self-Hosting Now",
        "level": 2
      },
      {
        "id": "choose-simple-quiet-hardware-first",
        "title": "Choose Simple, Quiet Hardware First",
        "level": 2
      },
      {
        "id": "start-with-three-high-value-apps",
        "title": "Start With Three High-Value Apps",
        "level": 2
      },
      {
        "id": "keep-updates-remote-access-and-backups-safe",
        "title": "Keep Updates, Remote Access, and Backups Safe",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "do-i-need-to-know-linux-commands-to-self-host-at-home",
        "title": "Do I need to know Linux commands to self-host at home?",
        "level": 3
      },
      {
        "id": "is-self-hosting-at-home-safe-for-my-family-network",
        "title": "Is self-hosting at home safe for my family network?",
        "level": 3
      },
      {
        "id": "what-happens-if-my-home-power-goes-out",
        "title": "What happens if my home power goes out?",
        "level": 3
      }
    ],
    "faqs": [
      {
        "question": "Do I need to know Linux commands to self-host at home?",
        "answer": "No. Modern dashboards like CasaOS, Umbrel, and NAS app stores handle installation, storage paths, and updates visually through your web browser. Learning basic concepts like backups and local IP addresses matters far more than memorizing terminal commands."
      },
      {
        "question": "Is self-hosting at home safe for my family network?",
        "answer": "Yes, as long as you do not forward router ports directly to the open internet. Keeping services private on your local network and using an encrypted mesh VPN like Tailscale for remote access keeps automated scanners out."
      },
      {
        "question": "What happens if my home power goes out?",
        "answer": "Most mini PCs can be set in BIOS to power back on automatically after electricity returns. Pairing the server with a small uninterruptible power supply (UPS) prevents sudden shutdowns from corrupting databases."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">Self-hosting used to require comfort with Linux terminals, manual web server configs, and hand-written firewall rules. Today, practical self-hosting for non-developers looks much closer to installing apps on a smartphone or smart TV—provided you choose the right starting hardware, avoid risky router settings, and keep backups boring and automatic.</p>\n<h2 id=\"why-non-developers-are-self-hosting-now\">Why Non-Developers Are Self-Hosting Now</h2>\n<p>Subscription fatigue and quiet changes to cloud storage pricing have pushed households and small teams to bring everyday tools back under their own roof. You do not need to write code to replace paid password managers, cloud photo storage, or family note-taking apps.</p>\n<p>Modern app-store layers such as CasaOS, Umbrel, and TrueNAS Apps wrap complex container setups inside clean web dashboards. You pick an application, set a username and password, choose a storage folder, and click Install.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Approach</th><th>Technical Effort</th><th>Best For</th><th>Maintenance Load</th></tr></thead><tbody><tr><td>Managed NAS (Synology / QNAP)</td><td>Lowest</td><td>Photos, file sync, simple backups</td><td>Automatic OS updates</td></tr><tr><td>App-Store OS (CasaOS / Umbrel)</td><td>Low</td><td>Mini PCs, ad blocking, media, notes</td><td>Click-to-update dashboard</td></tr><tr><td>PaaS Panel (Coolify / Dockge)</td><td>Moderate</td><td>Web apps, n8n, team tools</td><td>Scheduled container updates</td></tr><tr><td>Raw Docker Compose CLI</td><td>Higher</td><td>Custom stacks and fine-grained tuning</td><td>Manual terminal edits</td></tr></tbody></table></div>\n<h2 id=\"choose-simple-quiet-hardware-first\">Choose Simple, Quiet Hardware First</h2>\n<p>Avoid turning your main work laptop or an old power-hungry desktop tower into your first server. A refurbished business mini PC (such as an Intel N100 or 8th-gen Core mini desktop) costs less than a year of many cloud subscriptions, fits on a bookshelf, and sips 10 to 15 watts at idle.</p>\n<p>Look for three practical specs before buying:</p>\n<ul><li><strong>16 GB of RAM:</strong> Gives plenty of breathing room for five to ten lightweight apps without sluggishness.</li><li><strong>500 GB to 1 TB SSD:</strong> Keeps the operating system and app databases snappy.</li><li><strong>Wired Ethernet port:</strong> Plugging directly into your router prevents random Wi-Fi dropouts during backups.</li></ul>\n<h2 id=\"start-with-three-high-value-apps\">Start With Three High-Value Apps</h2>\n<p>Trying to replace every SaaS tool in one weekend creates frustration. Start with three forgiving applications that deliver immediate daily value without breaking anything if you restart the box:</p>\n<ol><li><strong>Network-wide ad &amp; tracker blocking (AdGuard Home or Pi-hole):</strong> Speeds up browsing across phones, tablets, and smart TVs with minimal configuration.</li><li><strong>Password management (Vaultwarden):</strong> Stores family logins locally while syncing cleanly with official Bitwarden browser extensions and mobile apps.</li><li><strong>Document or recipe organization (Paperless-ngx or Mealie):</strong> Gives you searchable household records without storing sensitive scans on third-party servers.</li></ol>\n<h2 id=\"keep-updates-remote-access-and-backups-safe\">Keep Updates, Remote Access, and Backups Safe</h2>\n<p>The biggest mistake beginners make is opening ports on their home router so they can reach their server from a coffee shop. Exposing home services directly to the public internet invites automated login bots within minutes.</p>\n<p>Instead, follow three non-negotiable habits:</p>\n<ul><li><strong>Use mesh VPN access instead of port forwarding:</strong> Tools like Tailscale create a private encrypted tunnel between your phone and your home server in two minutes without touching router firewall rules.</li><li><strong>Automate an off-server backup:</strong> A RAID drive protects against disk failure, not accidental deletion or power surges. Back up your app data folder to an external USB drive or encrypted cloud bucket weekly.</li><li><strong>Record your recovery basics:</strong> Write down your server IP address, admin account location, and password vault emergency key in a safe physical place.</li></ul>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Practical self-hosting is no longer an engineering hobby reserved for Linux veterans. With a quiet mini PC, a visual app dashboard, private VPN access, and automated backups, non-developers can run reliable personal software in an afternoon.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"do-i-need-to-know-linux-commands-to-self-host-at-home\">Do I need to know Linux commands to self-host at home?</h3>\n<p>No. Modern dashboards like CasaOS, Umbrel, and NAS app stores handle installation, storage paths, and updates visually through your web browser. Learning basic concepts like backups and local IP addresses matters far more than memorizing terminal commands.</p>\n<h3 id=\"is-self-hosting-at-home-safe-for-my-family-network\">Is self-hosting at home safe for my family network?</h3>\n<p>Yes, as long as you do not forward router ports directly to the open internet. Keeping services private on your local network and using an encrypted mesh VPN like Tailscale for remote access keeps automated scanners out.</p>\n<h3 id=\"what-happens-if-my-home-power-goes-out\">What happens if my home power goes out?</h3>\n<p>Most mini PCs can be set in BIOS to power back on automatically after electricity returns. Pairing the server with a small uninterruptible power supply (UPS) prevents sudden shutdowns from corrupting databases.</p>",
    "heroRole": "secondary",
    "popularRank": 1
  },
  {
    "id": "art-03",
    "slug": "home-server-security-and-remote-access",
    "title": "Home-Server Security and Remote Access: Safe Architecture Guide",
    "subtitle": "Secure your home server and remote access without risky port forwarding. Compare Tailscale, WireGuard, Cloudflare Tunnels, reverse proxies, and firewall rules.",
    "excerpt": "The moment a home server becomes useful, you want to reach it from outside your house. Unfortunately, punching holes in your home router firewall is also the fastest way to expose unpatched admin panels to automated internet scanners. Securing a home server means separating private administration from public traffic and minimizing what can ever be reached remotely.",
    "description": "Secure your home server and remote access without risky port forwarding. Compare Tailscale, WireGuard, Cloudflare Tunnels, reverse proxies, and firewall rules.",
    "keyword": "home server security and remote access",
    "category": "cybersecurity",
    "categoryLabel": "Cybersecurity",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Security & Systems Desk",
      "bio": "Practical Linux networking, container hardening, and zero-trust infrastructure playbooks."
    },
    "date": "2026-12-05",
    "displayDate": "Dec 5, 2026",
    "readingTime": "4 min read",
    "wordCount": 693,
    "image": "https://tse1.mm.bing.net/th?q=home%20server%20network%20security%20VPN%20setup&w=948&h=548&c=7",
    "imageAlt": "Home server network security and encrypted VPN remote access",
    "tags": [
      "Security",
      "Remote Access",
      "Homelab"
    ],
    "toc": [
      {
        "id": "stop-opening-router-ports-by-default",
        "title": "Stop Opening Router Ports by Default",
        "level": 2
      },
      {
        "id": "lock-down-the-host-before-adding-remote-tools",
        "title": "Lock Down the Host Before Adding Remote Tools",
        "level": 2
      },
      {
        "id": "choose-the-right-remote-access-pattern",
        "title": "Choose the Right Remote Access Pattern",
        "level": 2
      },
      {
        "id": "verify-exposure-from-outside-your-network",
        "title": "Verify Exposure From Outside Your Network",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "is-tailscale-safer-than-port-forwarding-on-my-home-router",
        "title": "Is Tailscale safer than port forwarding on my home router?",
        "level": 3
      },
      {
        "id": "should-i-use-a-reverse-proxy-if-i-only-access-apps-over-a-vpn",
        "title": "Should I use a reverse proxy if I only access apps over a VPN?",
        "level": 3
      },
      {
        "id": "why-is-docker-still-reachable-even-after-i-enable-ufw",
        "title": "Why is Docker still reachable even after I enable UFW?",
        "level": 3
      }
    ],
    "faqs": [
      {
        "question": "Is Tailscale safer than port forwarding on my home router?",
        "answer": "Yes, for almost every personal home server. Tailscale uses WireGuard encryption and authenticates each device through your identity provider without opening inbound ports on your router, keeping services invisible to public port scans."
      },
      {
        "question": "Should I use a reverse proxy if I only access apps over a VPN?",
        "answer": "A reverse proxy is optional over a VPN, though many homelabbers still run Caddy or Nginx internally so they can use clean HTTPS local hostnames instead of remembering port numbers."
      },
      {
        "question": "Why is Docker still reachable even after I enable UFW?",
        "answer": "Docker inserts forwarding rules into the DOCKER iptables chain before standard UFW host input rules run. Bind container ports to 127.0.0.1 when proxied locally or restrict external access in the DOCKER-USER chain."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">The moment a home server becomes useful, you want to reach it from outside your house. Unfortunately, punching holes in your home router firewall is also the fastest way to expose unpatched admin panels to automated internet scanners. Securing a home server means separating private administration from public traffic and minimizing what can ever be reached remotely.</p>\n<h2 id=\"stop-opening-router-ports-by-default\">Stop Opening Router Ports by Default</h2>\n<p>Every open port on your residential IP address is probed continuously by automated bots looking for weak passwords, outdated services, and misconfigured containers. Unless you intentionally host a public website for anonymous visitors, you rarely need ports 80, 443, or 22 open on your router.</p>\n<p>Keeping your router closed while using authenticated tunnels shrinks your attack surface dramatically. Only devices enrolled in your private identity network—or traffic passing through an authenticated edge proxy—can reach internal services.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Remote Access Method</th><th>Public Ports Open</th><th>Best Use Case</th><th>Primary Security Control</th></tr></thead><tbody><tr><td>Mesh VPN (Tailscale / NetBird)</td><td>None</td><td>Admin panels, SSH, private family apps</td><td>Identity SSO + device keys + ACLs</td></tr><tr><td>Self-Hosted WireGuard</td><td>UDP 51820 only</td><td>Full control, minimal dependencies</td><td>Cryptographic peer keypairs</td></tr><tr><td>Cloudflare Tunnel</td><td>None</td><td>Sharing select web apps with outsiders</td><td>Cloudflare Access + WAF + TLS</td></tr><tr><td>Direct Port Forwarding + Reverse Proxy</td><td>TCP 80 / 443</td><td>Self-managed public hosting</td><td>UFW / DOCKER-USER + Fail2ban + MFA</td></tr></tbody></table></div>\n<h2 id=\"lock-down-the-host-before-adding-remote-tools\">Lock Down the Host Before Adding Remote Tools</h2>\n<p>Remote access cannot compensate for an unhardened host operating system. Before installing tunnels or exposing web apps, enforce a baseline on the server itself:</p>\n<ol><li><strong>Disable password SSH logins:</strong> Require Ed25519 SSH keys and set <code>PasswordAuthentication no</code> in <code>/etc/ssh/sshd_config</code>.</li><li><strong>Audit Docker port bindings:</strong> Remember that Docker manipulates <code>iptables</code> directly and can bypass UFW rules when containers publish <code>0.0.0.0:PORT</code>. Bind private services to <code>127.0.0.1</code> or use <code>DOCKER-USER</code> firewall rules.</li><li><strong>Enable unattended security updates:</strong> Keep the Linux kernel, OpenSSH, and container runtime patched automatically.</li><li><strong>Separate admin access from app access:</strong> Never expose Proxmox, Portainer, or router UIs on a public domain.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Bind private services to localhost</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\"># Safer Docker Compose port mapping when fronted by a reverse proxy or VPN\nports:\n  - &quot;127.0.0.1:8080:8080&quot;</code></pre></div>\n<h2 id=\"choose-the-right-remote-access-pattern\">Choose the Right Remote Access Pattern</h2>\n<p>Most homelabs fall into two distinct groups: private personal tools (dashboards, NAS files, SSH) and shared web apps (photo albums or family calendars). Treat them separately rather than putting everything behind one public wildcard domain.</p>\n<ul><li><strong>For private access:</strong> Use a mesh VPN like Tailscale or self-hosted WireGuard. Your laptop and phone authenticate with MFA and reach internal services using private Tailscale or LAN subnet IPs.</li><li><strong>For selective public sharing:</strong> Place a reverse proxy (Caddy or Traefik) or a zero-trust tunnel in front of only the specific service meant to be shared, and enforce multi-factor authentication at the proxy edge.</li></ul>\n<h2 id=\"verify-exposure-from-outside-your-network\">Verify Exposure From Outside Your Network</h2>\n<p>Never test security from your living room Wi-Fi. Switch your phone to cellular data and verify what responds on your home public IP and domain names.</p>\n<ul><li>Confirm SSH, Proxmox (<code>8006</code>), and database ports time out or refuse connections from cellular data.</li><li>Check TLS certificates and confirm HTTP requests redirect cleanly to HTTPS.</li><li>Verify that disabling a user account or revoking a VPN device key immediately cuts off access.</li></ul>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Safe home-server remote access relies on zero open admin ports, encrypted identity-based tunnels, localhost-bound containers, and automated patching. Keep administrative control strictly private and expose only what genuinely requires public URLs.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"is-tailscale-safer-than-port-forwarding-on-my-home-router\">Is Tailscale safer than port forwarding on my home router?</h3>\n<p>Yes, for almost every personal home server. Tailscale uses WireGuard encryption and authenticates each device through your identity provider without opening inbound ports on your router, keeping services invisible to public port scans.</p>\n<h3 id=\"should-i-use-a-reverse-proxy-if-i-only-access-apps-over-a-vpn\">Should I use a reverse proxy if I only access apps over a VPN?</h3>\n<p>A reverse proxy is optional over a VPN, though many homelabbers still run Caddy or Nginx internally so they can use clean HTTPS local hostnames instead of remembering port numbers.</p>\n<h3 id=\"why-is-docker-still-reachable-even-after-i-enable-ufw\">Why is Docker still reachable even after I enable UFW?</h3>\n<p>Docker inserts forwarding rules into the <code>DOCKER</code> iptables chain before standard UFW host input rules run. Bind container ports to <code>127.0.0.1</code> when proxied locally or restrict external access in the <code>DOCKER-USER</code> chain.</p>",
    "heroRole": "secondary"
  },
  {
    "id": "art-04",
    "slug": "senior-friendly-technology-and-digital-safety",
    "title": "Senior-Friendly Technology and Digital Safety: Practical Checklist",
    "subtitle": "Set up senior-friendly technology and digital safety with readable screens, simplified home layouts, scam call filtering, passwordless sign-ins, and safe support.",
    "excerpt": "Most mainstream gadgets ship tuned for speed and endless notifications rather than clarity, legibility, and calm error recovery. Setting up senior-friendly technology and digital safety is not about buying stripped-down \"toy\" devices—it is about configuring standard phones, tablets, and computers so everyday tasks stay effortless and modern scams hit firm guardrails.",
    "description": "Set up senior-friendly technology and digital safety with readable screens, simplified home layouts, scam call filtering, passwordless sign-ins, and safe support.",
    "keyword": "senior friendly technology and digital safety",
    "category": "gadgets",
    "categoryLabel": "Gadgets & Technology",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Personal Tech & Safety Desk",
      "bio": "Accessibility-first device guides, scam prevention checklists, and calm household computing."
    },
    "date": "2026-12-05",
    "displayDate": "Dec 5, 2026",
    "readingTime": "4 min read",
    "wordCount": 811,
    "image": "https://tse1.mm.bing.net/th?q=senior%20using%20tablet%20at%20home%20safely&w=948&h=548&c=7",
    "imageAlt": "Older adult safely using an accessible large-text tablet at home",
    "tags": [
      "Digital Safety",
      "Accessibility",
      "Consumer Tech"
    ],
    "toc": [
      {
        "id": "optimize-screens-touch-and-audio-before-anything-else",
        "title": "Optimize Screens, Touch, and Audio Before Anything Else",
        "level": 2
      },
      {
        "id": "defend-against-phishing-tech-support-popups-and-scams",
        "title": "Defend Against Phishing, Tech-Support Popups, and Scams",
        "level": 2
      },
      {
        "id": "replace-fragile-passwords-with-biometrics-and-shared-recovery",
        "title": "Replace Fragile Passwords With Biometrics and Shared Recovery",
        "level": 2
      },
      {
        "id": "set-up-safe-remote-help-and-automatic-backups",
        "title": "Set Up Safe Remote Help and Automatic Backups",
        "level": 2
      },
      {
        "id": "agree-on-a-simple-pause-rule-for-urgent-requests",
        "title": "Agree on a Simple \"Pause Rule\" for Urgent Requests",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "what-is-the-easiest-device-for-an-older-adult-who-dislikes-complicated-menus",
        "title": "What is the easiest device for an older adult who dislikes complicated menus?",
        "level": 3
      },
      {
        "id": "how-can-i-stop-fake-your-computer-is-infected-popups-for-my-parents",
        "title": "How can I stop fake \"Your Computer Is Infected\" popups for my parents?",
        "level": 3
      },
      {
        "id": "should-seniors-use-password-managers",
        "title": "Should seniors use password managers?",
        "level": 3
      }
    ],
    "faqs": [
      {
        "question": "What is the easiest device for an older adult who dislikes complicated menus?",
        "answer": "A large-screen tablet (such as a standard iPad with a simplified single-page Home Screen) is often easiest because apps stay full-screen, updates are automatic, and malware risk is far lower than on traditional desktop operating systems."
      },
      {
        "question": "How can I stop fake \"Your Computer Is Infected\" popups for my parents?",
        "answer": "Install a trusted browser ad/tracker blocker (such as uBlock Origin on supported browsers or Safari content blockers), switch home router DNS to a malware-blocking resolver like Quad9, and teach them to close the browser tab or hold the power button rather than calling any phone number on screen."
      },
      {
        "question": "Should seniors use password managers?",
        "answer": "Yes—especially when paired with biometric unlock (Face ID/fingerprint) and a shared family recovery vault so trusted relatives can assist safely if an account ever needs recovery."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">Most mainstream gadgets ship tuned for speed and endless notifications rather than clarity, legibility, and calm error recovery. Setting up senior-friendly technology and digital safety is not about buying stripped-down &quot;toy&quot; devices—it is about configuring standard phones, tablets, and computers so everyday tasks stay effortless and modern scams hit firm guardrails.</p>\n<h2 id=\"optimize-screens-touch-and-audio-before-anything-else\">Optimize Screens, Touch, and Audio Before Anything Else</h2>\n<p>Small font sizes, low-contrast grey text, and rapid double-tap gestures cause far more frustration than technology concepts themselves. Ten minutes in the built-in Accessibility settings transforms any iPad, iPhone, Android tablet, or Windows PC:</p>\n<ol><li><strong>Enlarge text and enable bold labels:</strong> Increase system font size, turn on Bold Text, and enable Button Shapes so clickable controls look unmistakably interactive.</li><li><strong>Simplify the home screen:</strong> Remove unused pre-installed apps into a secondary folder and keep only 6–8 daily essentials (Phone, Messages, Photos, Video Calls, Calendar, Browser) on page one.</li><li><strong>Slow down touch &amp; click sensitivity:</strong> Adjust Touch Accommodations (ignore accidental brief brushes) and enable <strong>Tap to Click</strong> or steady cursor speeds on laptops.</li><li><strong>Configure hearing-aid and captions support:</strong> Enable system-wide Live Captions and test speaker volume profiles during a real phone call.</li></ol>\n<div class=\"table-wrap\"><table><thead><tr><th>Area</th><th>Built-In Setting to Enable</th><th>Practical Benefit</th></tr></thead><tbody><tr><td>Display &amp; Reading</td><td>Larger Dynamic Type + High Contrast + Bold Text</td><td>Reduces eye strain and mis-taps</td></tr><tr><td>Home Screen</td><td>Single-page pinned essentials + large icons</td><td>Prevents getting lost in app drawers</td></tr><tr><td>Calling &amp; Alerts</td><td>Silence Unknown Callers / Spam Call Filtering</td><td>Blocks robocalls and spoofed support scams</td></tr><tr><td>Sign-In &amp; Passwords</td><td>Face ID / Fingerprint + Shared Family Password Vault</td><td>Eliminates forgotten passwords and sticky notes</td></tr></tbody></table></div>\n<h2 id=\"defend-against-phishing-tech-support-popups-and-scams\">Defend Against Phishing, Tech-Support Popups, and Scams</h2>\n<p>Today’s biggest threats to older adults rarely involve complex hacking—they rely on urgency, fear, and fake brand impersonation over phone calls, SMS links, and full-screen browser scare popups.</p>\n<p>Put layered, automatic protections in place without creating friction:</p>\n<ul><li><strong>Block malicious domains at the network level:</strong> Configure DNS filtering (such as Quad9, Cloudflare <code>1.1.1.2</code> / <code>1.1.1.3</code>, or NextDNS) on the home router so known phishing and fake tech-support domains fail to load automatically.</li><li><strong>Install a reputable content blocker in the browser:</strong> Removing misleading &quot;Download Here&quot; ads and fake virus-warning banners eliminates the #1 entry point for remote-access scams.</li><li><strong>Turn on &quot;Silence Unknown Callers&quot; or carrier spam blocking:</strong> Verified contacts and doctor offices ring normally while unknown numbers go straight to voicemail for screening.</li><li><strong>Use a dedicated non-admin daily account on computers:</strong> On Windows or macOS, daily browsing from a standard (non-administrator) account stops unexpected installers from making system changes silently.</li></ul>\n<h2 id=\"replace-fragile-passwords-with-biometrics-and-shared-recovery\">Replace Fragile Passwords With Biometrics and Shared Recovery</h2>\n<p>Forcing anyone to type 16-character passwords on a tablet keyboard guarantees password lockouts and unsafe reuse. Instead:</p>\n<ul><li>Enable <strong>Face ID, Touch ID, or Windows Hello PINs</strong> for device unlock and banking apps.</li><li>Store logins in a <strong>shared family password manager</strong> (such as 1Password Families or Bitwarden/Vaultwarden) so a trusted family member can help recover an account without guessing security questions.</li><li>Turn on <strong>two-factor authentication (2FA)</strong> on primary email, banking, and Apple/Google accounts—using an authenticator app or hardware passkey rather than SMS whenever possible.</li></ul>\n<h2 id=\"set-up-safe-remote-help-and-automatic-backups\">Set Up Safe Remote Help and Automatic Backups</h2>\n<p>When something does go wrong, frantic phone instructions (&quot;click the tiny icon at the top right&quot;) stress everyone out. Pre-configure <strong>built-in, consent-based remote assistance</strong> (like Apple SharePlay Screen Sharing, Chrome Remote Desktop, or Quick Assist) and enable automatic encrypted cloud/local backups so photos and contacts survive a lost or broken device.</p>\n<h2 id=\"agree-on-a-simple-pause-rule-for-urgent-requests\">Agree on a Simple &quot;Pause Rule&quot; for Urgent Requests</h2>\n<p>Remind loved ones of one simple family rule: <strong>no legitimate bank, government agency, or tech company ever asks for gift cards, wire transfers, remote-control software, or one-time security codes over an unsolicited call</strong>. Hanging up and calling the verified number on the back of a bank card stops nearly every impersonation scam cold.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Senior-friendly technology works best when accessibility, scam filtering, passwordless sign-ins, and effortless backups work quietly in the background. Spend half an hour tailoring a standard tablet or computer once, and everyday communication stays joyful, independent, and safe.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"what-is-the-easiest-device-for-an-older-adult-who-dislikes-complicated-menus\">What is the easiest device for an older adult who dislikes complicated menus?</h3>\n<p>A large-screen tablet (such as a standard iPad with a simplified single-page Home Screen) is often easiest because apps stay full-screen, updates are automatic, and malware risk is far lower than on traditional desktop operating systems.</p>\n<h3 id=\"how-can-i-stop-fake-your-computer-is-infected-popups-for-my-parents\">How can I stop fake &quot;Your Computer Is Infected&quot; popups for my parents?</h3>\n<p>Install a trusted browser ad/tracker blocker (such as uBlock Origin on supported browsers or Safari content blockers), switch home router DNS to a malware-blocking resolver like Quad9, and teach them to close the browser tab or hold the power button rather than calling any phone number on screen.</p>\n<h3 id=\"should-seniors-use-password-managers\">Should seniors use password managers?</h3>\n<p>Yes—especially when paired with biometric unlock (Face ID/fingerprint) and a shared family recovery vault so trusted relatives can assist safely if an account ever needs recovery.</p>",
    "trendingRank": 2
  },
  {
    "id": "art-05",
    "slug": "proxmox-and-virtualization-for-home-labs",
    "title": "Proxmox and Virtualization for Home Labs: Clean Setup Guide",
    "subtitle": "Plan Proxmox and virtualization for home labs cleanly: choose between LXC containers and VMs, size RAM and SSDs, set up snapshots, and avoid storage pitfalls.",
    "excerpt": "Installing every self-hosted tool directly onto a single Linux machine works until one package upgrade breaks something else. Proxmox Virtual Environment (VE) solves that fragility by turning a modest mini PC or tower into a clean hypervisor where operating systems, Docker hosts, and test sandboxes stay isolated, backed up, and easy to roll back.",
    "description": "Plan Proxmox and virtualization for home labs cleanly: choose between LXC containers and VMs, size RAM and SSDs, set up snapshots, and avoid storage pitfalls.",
    "keyword": "proxmox and virtualization for home labs",
    "category": "gadgets",
    "categoryLabel": "Gadgets & Technology",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Hardware & Homelab Desk",
      "bio": "Mini-PC sizing, virtualization architecture, and reliable homelab storage planning."
    },
    "date": "2026-12-05",
    "displayDate": "Dec 5, 2026",
    "readingTime": "4 min read",
    "wordCount": 671,
    "image": "https://tse1.mm.bing.net/th?q=Proxmox%20virtualization%20home%20lab%20mini%20PC&w=948&h=548&c=7",
    "imageAlt": "Proxmox virtualization home lab server cluster on mini PC hardware",
    "tags": [
      "Proxmox",
      "Virtualization",
      "Homelab"
    ],
    "toc": [
      {
        "id": "why-proxmox-fits-modern-home-labs",
        "title": "Why Proxmox Fits Modern Home Labs",
        "level": 2
      },
      {
        "id": "lxc-containers-vs-virtual-machines",
        "title": "LXC Containers vs. Virtual Machines",
        "level": 2
      },
      {
        "id": "plan-hardware-storage-and-ssd-wear-early",
        "title": "Plan Hardware, Storage, and SSD Wear Early",
        "level": 2
      },
      {
        "id": "build-a-repeatable-backup-strategy",
        "title": "Build a Repeatable Backup Strategy",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "should-i-run-docker-directly-on-the-proxmox-host",
        "title": "Should I run Docker directly on the Proxmox host?",
        "level": 3
      },
      {
        "id": "how-much-ram-do-i-need-for-a-proxmox-home-lab",
        "title": "How much RAM do I need for a Proxmox home lab?",
        "level": 3
      },
      {
        "id": "can-proxmox-run-on-a-mini-pc-instead-of-rack-server-hardware",
        "title": "Can Proxmox run on a mini PC instead of rack server hardware?",
        "level": 3
      }
    ],
    "faqs": [
      {
        "question": "Should I run Docker directly on the Proxmox host?",
        "answer": "No. Keep the Proxmox host clean as a pure hypervisor and run Docker inside a dedicated Debian or Ubuntu VM (or an LXC if you understand the nesting caveats). A VM isolates Docker’s iptables rules and upgrades from Proxmox itself."
      },
      {
        "question": "How much RAM do I need for a Proxmox home lab?",
        "answer": "You can start experimenting with 16 GB of RAM, which comfortably runs 2–3 lightweight VMs and several LXC containers. Upgrading to 32 GB or 64 GB gives comfortable headroom for media, automation, and testing labs."
      },
      {
        "question": "Can Proxmox run on a mini PC instead of rack server hardware?",
        "answer": "Yes. Quiet Intel and AMD mini PCs are among the most popular Proxmox home lab hosts because they deliver 6 to 16 threads while drawing under 20 watts at idle."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">Installing every self-hosted tool directly onto a single Linux machine works until one package upgrade breaks something else. Proxmox Virtual Environment (VE) solves that fragility by turning a modest mini PC or tower into a clean hypervisor where operating systems, Docker hosts, and test sandboxes stay isolated, backed up, and easy to roll back.</p>\n<h2 id=\"why-proxmox-fits-modern-home-labs\">Why Proxmox Fits Modern Home Labs</h2>\n<p>Proxmox combines KVM full virtualization and lightweight Linux Containers (LXC) inside one browser-based management console. Instead of rebuilding an entire server after an experiment goes wrong, you click <strong>Snapshot</strong>, test your change, and roll back in ten seconds if anything misbehaves.</p>\n<p>Virtualization also lets you separate critical infrastructure—such as your router, DNS blocker, or NAS—from noisy experimental apps that you restart frequently.</p>\n<h2 id=\"lxc-containers-vs-virtual-machines\">LXC Containers vs. Virtual Machines</h2>\n<p>Choosing between an LXC container and a full VM is the most common design question in a Proxmox homelab. Each serves a distinct purpose:</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Feature</th><th>LXC Container</th><th>Full Virtual Machine (KVM)</th></tr></thead><tbody><tr><td>Startup Speed &amp; Overhead</td><td>Seconds; shares host Linux kernel</td><td>Slower; runs complete dedicated OS kernel</td></tr><tr><td>RAM Footprint</td><td>Minimal (often 128–512 MB idle)</td><td>Higher (typically 1–4 GB+ allocated)</td></tr><tr><td>Docker Compatibility</td><td>Possible, but updates can hit kernel quirks</td><td>Best practice: run Docker inside an Ubuntu/Debian VM</td></tr><tr><td>OS Choice</td><td>Linux templates only</td><td>Linux, Windows, BSD, OPNsense</td></tr><tr><td>Hardware Passthrough</td><td>Straightforward GPU/iGPU sharing</td><td>Clean PCIe / USB controller passthrough</td></tr></tbody></table></div>\n<p>A clean rule of thumb works well for most homes: use <strong>LXCs</strong> for single-purpose lightweight Linux services (DNS, reverse proxy, media servers) and use a <strong>dedicated Linux VM</strong> for your Docker stack so container networking and kernel modules stay predictable.</p>\n<h2 id=\"plan-hardware-storage-and-ssd-wear-early\">Plan Hardware, Storage, and SSD Wear Early</h2>\n<p>Proxmox runs happily on consumer mini PCs with 16 GB to 64 GB of RAM, a 4- to 8-core CPU, and NVMe storage. However, consumer SSDs can wear out quickly if you enable enterprise-style ZFS RAID mirrors without checking drive endurance.</p>\n<p>Follow these practical hardware guidelines:</p>\n<ul><li><strong>RAM comes first:</strong> Memory runs out long before CPU cores do in home virtualization. Aim for at least 32 GB if you plan to run multiple VMs alongside Docker and local tools.</li><li><strong>Mind SSD endurance:</strong> Use TLC NVMe drives with solid TBW ratings rather than cheap QLC drives, especially for VM disks and Proxmox logs.</li><li><strong>Separate boot and VM storage when possible:</strong> Keeping Proxmox OS on a small 128–256 GB SSD and VM/LXC disks on a second 1–2 TB NVMe simplifies reinstalls.</li></ul>\n<h2 id=\"build-a-repeatable-backup-strategy\">Build a Repeatable Backup Strategy</h2>\n<p>Proxmox snapshots are convenient before software updates, <strong>but snapshots are not backups</strong>. If the underlying SSD fails, snapshots vanish alongside the VM.</p>\n<p>Configure <strong>Proxmox Backup Server (PBS)</strong> on a secondary low-power box or mount a NAS/USB backup target inside Proxmox Datacenter Storage:</p>\n<ol><li>Schedule automated nightly or weekly <code>vzdump</code> backups during off-peak hours.</li><li>Retain at least 7 daily and 4 weekly restore points using Zstandard (<code>zstd</code>) compression.</li><li>Test restoring one non-critical VM to a new VM ID once a quarter to prove your backups actually boot.</li></ol>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Proxmox gives home labs enterprise-grade isolation, instant snapshots, and clean backups on affordable consumer hardware. Keep Docker inside a dedicated VM, reserve LXCs for lean Linux utilities, watch consumer SSD wear, and store compressed backups off the main host.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"should-i-run-docker-directly-on-the-proxmox-host\">Should I run Docker directly on the Proxmox host?</h3>\n<p>No. Keep the Proxmox host clean as a pure hypervisor and run Docker inside a dedicated Debian or Ubuntu VM (or an LXC if you understand the nesting caveats). A VM isolates Docker’s iptables rules and upgrades from Proxmox itself.</p>\n<h3 id=\"how-much-ram-do-i-need-for-a-proxmox-home-lab\">How much RAM do I need for a Proxmox home lab?</h3>\n<p>You can start experimenting with 16 GB of RAM, which comfortably runs 2–3 lightweight VMs and several LXC containers. Upgrading to 32 GB or 64 GB gives comfortable headroom for media, automation, and testing labs.</p>\n<h3 id=\"can-proxmox-run-on-a-mini-pc-instead-of-rack-server-hardware\">Can Proxmox run on a mini PC instead of rack server hardware?</h3>\n<p>Yes. Quiet Intel and AMD mini PCs are among the most popular Proxmox home lab hosts because they deliver 6 to 16 threads while drawing under 20 watts at idle.</p>",
    "trendingRank": 3
  },
  {
    "id": "art-06",
    "slug": "wordpress-security-for-small-businesses",
    "title": "WordPress Security for Small Businesses: Practical Hardening",
    "subtitle": "Protect WordPress security for small businesses with practical steps: plugin hygiene, 2FA, least-privilege roles, WAF rules, off-site backups, and safe updates.",
    "excerpt": "WordPress powers a huge share of small-business websites, which also makes it a constant target for automated bots scanning for outdated plugins, leaked admin passwords, and abandoned staging sites. Effective WordPress security for small businesses does not require enterprise budgets—it relies on boring fundamentals applied consistently.",
    "description": "Protect WordPress security for small businesses with practical steps: plugin hygiene, 2FA, least-privilege roles, WAF rules, off-site backups, and safe updates.",
    "keyword": "WordPress security for small businesses",
    "category": "cybersecurity",
    "categoryLabel": "Cybersecurity",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Security & Systems Desk",
      "bio": "Practical Linux networking, container hardening, and zero-trust infrastructure playbooks."
    },
    "date": "2026-12-04",
    "displayDate": "Dec 4, 2026",
    "readingTime": "4 min read",
    "wordCount": 678,
    "image": "https://tse1.mm.bing.net/th?q=WordPress%20website%20security%20dashboard%20laptop&w=948&h=548&c=7",
    "imageAlt": "WordPress website security and authentication dashboard on laptop",
    "tags": [
      "WordPress",
      "Cybersecurity",
      "Small Business"
    ],
    "toc": [
      {
        "id": "understand-where-small-business-breaches-actually-happen",
        "title": "Understand Where Small-Business Breaches Actually Happen",
        "level": 2
      },
      {
        "id": "lock-down-logins-and-user-accounts-first",
        "title": "Lock Down Logins and User Accounts First",
        "level": 2
      },
      {
        "id": "keep-plugins-lean-and-updates-safe",
        "title": "Keep Plugins Lean and Updates Safe",
        "level": 2
      },
      {
        "id": "add-edge-protection-and-off-site-backups",
        "title": "Add Edge Protection and Off-Site Backups",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "do-i-need-multiple-wordpress-security-plugins-installed-at-the-same-time",
        "title": "Do I need multiple WordPress security plugins installed at the same time?",
        "level": 3
      },
      {
        "id": "is-hiding-the-wp-login-php-url-enough-to-secure-wordpress",
        "title": "Is hiding the `/wp-login.php` URL enough to secure WordPress?",
        "level": 3
      },
      {
        "id": "how-often-should-a-small-business-back-up-its-wordpress-site",
        "title": "How often should a small business back up its WordPress site?",
        "level": 3
      }
    ],
    "faqs": [
      {
        "question": "Do I need multiple WordPress security plugins installed at the same time?",
        "answer": "No. Running two security plugins together often causes conflicts, false lockouts, and slower page loads. Pair a single reputable security setup (or host-level WAF + Cloudflare) with strong 2FA, minimal plugins, and off-site backups."
      },
      {
        "question": "Is hiding the `/wp-login.php` URL enough to secure WordPress?",
        "answer": "No. Changing the login slug reduces automated log noise, but it is only obscurity—not real security. Always combine login rate limiting with unique passwords and mandatory 2FA."
      },
      {
        "question": "How often should a small business back up its WordPress site?",
        "answer": "Sites with regular content updates should run daily automated off-site database and file backups; e-commerce or WooCommerce stores taking orders should take more frequent database snapshots (hourly or real-time) stored off-server."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">WordPress powers a huge share of small-business websites, which also makes it a constant target for automated bots scanning for outdated plugins, leaked admin passwords, and abandoned staging sites. Effective WordPress security for small businesses does not require enterprise budgets—it relies on boring fundamentals applied consistently.</p>\n<h2 id=\"understand-where-small-business-breaches-actually-happen\">Understand Where Small-Business Breaches Actually Happen</h2>\n<p>Most small-business WordPress compromises do not come from exotic zero-day exploits against WordPress core. Overwhelmingly, attackers enter through three predictable doors:</p>\n<ol><li><strong>Outdated or abandoned plugins and themes:</strong> Installing 35 plugins and letting a form or slider plugin go unpatched for two years.</li><li><strong>Weak or reused admin passwords without 2FA:</strong> Automated credential-stuffing scripts test leaked passwords against <code>/wp-login.php</code> and <code>xmlrpc.php</code> nonstop.</li><li><strong>Forgotten test copies and excessive admin accounts:</strong> Old <code>/staging</code> folders left on the same hosting account or former contractors still holding Administrator privileges.</li></ol>\n<div class=\"table-wrap\"><table><thead><tr><th>Security Layer</th><th>Practical Action</th><th>Risk Reduced</th></tr></thead><tbody><tr><td>Identity &amp; Access</td><td>Enforce 2FA for all editors/admins; audit user roles</td><td>Blocks brute-force and credential stuffing</td></tr><tr><td>Plugins &amp; Themes</td><td>Delete inactive plugins; replace unmaintained ones</td><td>Closes the #1 source of remote exploits</td></tr><tr><td>Network &amp; Edge</td><td>Enable Cloudflare WAF + rate-limit <code>/wp-login.php</code></td><td>Stops automated bot floods before PHP runs</td></tr><tr><td>Hosting &amp; Files</td><td>Disable file editing in dashboard (<code>DISALLOW_FILE_EDIT</code>)</td><td>Limits damage if an editor account is compromised</td></tr><tr><td>Recovery</td><td>Automated daily off-site backups + quarterly restore test</td><td>Guarantees fast recovery from ransomware or bad updates</td></tr></tbody></table></div>\n<h2 id=\"lock-down-logins-and-user-accounts-first\">Lock Down Logins and User Accounts First</h2>\n<p>Start with identity hygiene—it takes fifteen minutes and blocks the highest-volume attacks immediately:</p>\n<ul><li><strong>Enforce Two-Factor Authentication (2FA):</strong> Require authenticator-app 2FA for every user who can publish posts or install plugins.</li><li><strong>Apply least privilege:</strong> Only the site owner and primary technical maintainer should have the <strong>Administrator</strong> role. Marketing writers and freelancers belong on <strong>Editor</strong> or <strong>Author</strong>.</li><li><strong>Remove old contractor accounts and generic <code>admin</code> usernames:</strong> Audit Users quarterly and revoke stale application passwords.</li><li><strong>Disable XML-RPC if unused:</strong> Most modern sites no longer rely on legacy XML-RPC publishing; blocking or rate-limiting <code>/xmlrpc.php</code> removes a common brute-force amplifier.</li></ul>\n<h2 id=\"keep-plugins-lean-and-updates-safe\">Keep Plugins Lean and Updates Safe</h2>\n<p>Every extra plugin adds maintenance surface. Review your plugin list every quarter and ask whether each plugin is actively maintained (updated within the past 6–12 months) and truly necessary.</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Harden wp-config.php file editing</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-php\">// Prevent code edits inside the WordPress admin dashboard\ndefine( &#x27;DISALLOW_FILE_EDIT&#x27;, true );</code></pre></div>\n<p>Before updating major plugins or WooCommerce:</p>\n<ol><li>Verify a fresh backup completed within the last 24 hours.</li><li>Test major plugin or theme updates on a <strong>protected staging copy</strong> (never leave staging public to search engines or anonymous visitors).</li><li>Enable automatic updates for WordPress core minor security releases and trusted well-maintained plugins.</li></ol>\n<h2 id=\"add-edge-protection-and-off-site-backups\">Add Edge Protection and Off-Site Backups</h2>\n<p>Putting your domain behind an edge Web Application Firewall (such as Cloudflare’s managed rules and login rate limiting) filters out noisy scanner traffic before it ever touches your web server.</p>\n<p>Finally, <strong>never store backups exclusively on the same hosting server</strong>. If the hosting account is compromised, local backups are encrypted or deleted alongside the live site. Configure daily encrypted backups to independent off-site storage (S3, Backblaze B2, or a separate backup provider) with at least 14–30 days of retention.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Strong WordPress security for small businesses comes down to five habits: enforce 2FA and minimal admin roles, trim unused plugins, keep updates current, add edge login rate limiting, and maintain verified off-site daily backups.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"do-i-need-multiple-wordpress-security-plugins-installed-at-the-same-time\">Do I need multiple WordPress security plugins installed at the same time?</h3>\n<p>No. Running two security plugins together often causes conflicts, false lockouts, and slower page loads. Pair a single reputable security setup (or host-level WAF + Cloudflare) with strong 2FA, minimal plugins, and off-site backups.</p>\n<h3 id=\"is-hiding-the-wp-login-php-url-enough-to-secure-wordpress\">Is hiding the <code>/wp-login.php</code> URL enough to secure WordPress?</h3>\n<p>No. Changing the login slug reduces automated log noise, but it is only obscurity—not real security. Always combine login rate limiting with unique passwords and mandatory 2FA.</p>\n<h3 id=\"how-often-should-a-small-business-back-up-its-wordpress-site\">How often should a small business back up its WordPress site?</h3>\n<p>Sites with regular content updates should run daily automated off-site database and file backups; e-commerce or WooCommerce stores taking orders should take more frequent database snapshots (hourly or real-time) stored off-server.</p>",
    "trendingRank": 4
  },
  {
    "id": "art-07",
    "slug": "open-source-alternatives-to-paid-saas",
    "title": "Open-Source Alternatives to Paid SaaS for Teams & Homes",
    "subtitle": "Replace expensive monthly subscriptions with reliable open-source alternatives to paid SaaS—covering docs, passwords, analytics, forms, and team automation.",
    "excerpt": "Per-seat SaaS pricing looks harmless for two users, then quietly balloons into thousands of dollars a year as a household or small business grows. Switching every tool at once creates unnecessary disruption, so the smartest approach is replacing high-markup, low-complexity subscriptions with mature open-source software you control.",
    "description": "Replace expensive monthly subscriptions with reliable open-source alternatives to paid SaaS—covering docs, passwords, analytics, forms, and team automation.",
    "keyword": "open-source alternatives to paid SaaS",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Everyday Self-Hosting Desk",
      "bio": "Clear, non-intimidating guides for households and teams adopting self-hosted software."
    },
    "date": "2026-12-04",
    "displayDate": "Dec 4, 2026",
    "readingTime": "4 min read",
    "wordCount": 550,
    "image": "https://tse1.mm.bing.net/th?q=open%20source%20software%20dashboard%20laptop&w=948&h=548&c=7",
    "imageAlt": "Open-source web application dashboard running on a clean laptop",
    "tags": [
      "Open Source",
      "SaaS Alternatives",
      "Productivity"
    ],
    "toc": [
      {
        "id": "where-open-source-alternatives-shine-most",
        "title": "Where Open-Source Alternatives Shine Most",
        "level": 2
      },
      {
        "id": "calculate-total-cost-honestly-before-migrating",
        "title": "Calculate Total Cost Honestly Before Migrating",
        "level": 2
      },
      {
        "id": "roll-out-one-replacement-per-month",
        "title": "Roll Out One Replacement Per Month",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "are-open-source-saas-alternatives-difficult-for-non-technical-staff-to-use",
        "title": "Are open-source SaaS alternatives difficult for non-technical staff to use?",
        "level": 3
      },
      {
        "id": "what-is-the-safest-way-to-back-up-self-hosted-business-tools",
        "title": "What is the safest way to back up self-hosted business tools?",
        "level": 3
      },
      {
        "id": "which-saas-tools-should-small-teams-keep-paid-instead-of-self-hosting",
        "title": "Which SaaS tools should small teams keep paid instead of self-hosting?",
        "level": 3
      }
    ],
    "faqs": [
      {
        "question": "Are open-source SaaS alternatives difficult for non-technical staff to use?",
        "answer": "Mature projects like Nextcloud, BookStack, Umbrel apps, and Vaultwarden offer polished web interfaces and mobile apps that feel familiar to anyone used to commercial cloud software."
      },
      {
        "question": "What is the safest way to back up self-hosted business tools?",
        "answer": "Run automated nightly database dumps and file backups to an encrypted off-site object storage bucket (such as Backblaze B2 or S3-compatible storage) and verify a test restore every quarter."
      },
      {
        "question": "Which SaaS tools should small teams keep paid instead of self-hosting?",
        "answer": "Transactional email sending, corporate email hosting, and billing/tax compliance are rarely worth self-hosting due to deliverability rules and regulatory overhead. Focus self-hosting on internal workflows, docs, files, analytics, and automation."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">Per-seat SaaS pricing looks harmless for two users, then quietly balloons into thousands of dollars a year as a household or small business grows. Switching every tool at once creates unnecessary disruption, so the smartest approach is replacing high-markup, low-complexity subscriptions with mature open-source software you control.</p>\n<h2 id=\"where-open-source-alternatives-shine-most\">Where Open-Source Alternatives Shine Most</h2>\n<p>Not every SaaS category is equally easy to self-host. Email delivery (SMTP) and global payment processing are usually best left to specialized providers. By contrast, internal knowledge bases, password vaults, website analytics, file sharing, and form builders run reliably on a single modest VPS or mini PC.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Paid SaaS Tool</th><th>Open-Source Alternative</th><th>Why Teams Switch</th><th>Typical Hosting Footprint</th></tr></thead><tbody><tr><td>1Password / LastPass</td><td>Vaultwarden (Bitwarden-compatible)</td><td>Zero per-seat fees; official Bitwarden apps work</td><td>256 MB RAM</td></tr><tr><td>Notion / Confluence</td><td>Outline or BookStack</td><td>Fast Markdown wiki, clean permissions, local backups</td><td>1 GB RAM</td></tr><tr><td>Google Workspace / Dropbox</td><td>Nextcloud</td><td>Files, calendars, contacts, and collaborative docs</td><td>2–4 GB RAM</td></tr><tr><td>Google Analytics</td><td>Plausible CE or Umami</td><td>Privacy-friendly, cookie-free, lightweight script</td><td>512 MB–1 GB RAM</td></tr><tr><td>Zapier / Make</td><td>n8n</td><td>Visual workflows, complex branching, self-hosted data</td><td>1–2 GB RAM</td></tr><tr><td>DocuSign / PandaDoc</td><td>Documenso</td><td>Self-hosted PDF signing with audit trails</td><td>1 GB RAM</td></tr><tr><td>Typeform</td><td>Formbricks or Tally-style self-hosted forms</td><td>Unlimited responses and clean webhook integration</td><td>1 GB RAM</td></tr></tbody></table></div>\n<h2 id=\"calculate-total-cost-honestly-before-migrating\">Calculate Total Cost Honestly Before Migrating</h2>\n<p>Open-source software eliminates license fees, not operational responsibility. Before migrating a critical business tool, weigh three practical factors:</p>\n<ol><li><strong>Managed hosting vs. self-hosting:</strong> Even if you rent a $12/month VPS with automated snapshots, replacing five $15/user/month tools for a six-person team saves hundreds monthly.</li><li><strong>Client app polish:</strong> Choose open-source projects that maintain strong mobile apps or standard protocols—such as Vaultwarden working directly with official Bitwarden browser extensions, or Nextcloud syncing through standard CalDAV/CardDAV.</li><li><strong>Exit portability:</strong> Favor tools that store data in open formats (Markdown, SQLite/PostgreSQL, standard folders) so you never trade vendor lock-in for obscure database formats.</li></ol>\n<h2 id=\"roll-out-one-replacement-per-month\">Roll Out One Replacement Per Month</h2>\n<p>Migrating everything in one weekend overwhelms non-technical teammates. Follow a calm rollout cadence:</p>\n<ul><li><strong>Month 1 — Passwords &amp; Secrets:</strong> Deploy Vaultwarden over HTTPS with MFA enabled and import existing CSV vaults.</li><li><strong>Month 2 — Internal Docs &amp; SOPs:</strong> Move onboarding checklists and client guides into BookStack or Outline.</li><li><strong>Month 3 — Automations &amp; Analytics:</strong> Migrate expensive multi-step Zapier zaps to self-hosted n8n and switch website tracking to Umami or Plausible.</li></ul>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Replacing bloated per-seat subscriptions with proven open-source alternatives cuts recurring software spend while keeping company and family data under your own roof. Start with portable, high-ROI tools like Vaultwarden, BookStack, Umami, and n8n, and automate nightly off-site backups from day one.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"are-open-source-saas-alternatives-difficult-for-non-technical-staff-to-use\">Are open-source SaaS alternatives difficult for non-technical staff to use?</h3>\n<p>Mature projects like Nextcloud, BookStack, Umbrel apps, and Vaultwarden offer polished web interfaces and mobile apps that feel familiar to anyone used to commercial cloud software.</p>\n<h3 id=\"what-is-the-safest-way-to-back-up-self-hosted-business-tools\">What is the safest way to back up self-hosted business tools?</h3>\n<p>Run automated nightly database dumps and file backups to an encrypted off-site object storage bucket (such as Backblaze B2 or S3-compatible storage) and verify a test restore every quarter.</p>\n<h3 id=\"which-saas-tools-should-small-teams-keep-paid-instead-of-self-hosting\">Which SaaS tools should small teams keep paid instead of self-hosting?</h3>\n<p>Transactional email sending, corporate email hosting, and billing/tax compliance are rarely worth self-hosting due to deliverability rules and regulatory overhead. Focus self-hosting on internal workflows, docs, files, analytics, and automation.</p>",
    "popularRank": 2
  },
  {
    "id": "art-08",
    "slug": "self-hosted-photo-media-libraries",
    "title": "Self-Hosted Photo and Media Libraries: Keep Memories Private",
    "subtitle": "Build fast self-hosted photo and media libraries with Immich and Jellyfin. Plan storage, mobile auto-upload, hardware transcoding, and 3-2-1 backups safely.",
    "excerpt": "Family photos and home videos are the hardest digital assets to replace—and the fastest way to outgrow monthly cloud storage tiers. Modern self-hosted photo and media libraries now match commercial apps for timeline speed, mobile auto-backup, and TV streaming while keeping originals stored on drives you own.",
    "description": "Build fast self-hosted photo and media libraries with Immich and Jellyfin. Plan storage, mobile auto-upload, hardware transcoding, and 3-2-1 backups safely.",
    "keyword": "self-hosted photo media libraries",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Everyday Self-Hosting Desk",
      "bio": "Clear, non-intimidating guides for households and teams adopting self-hosted software."
    },
    "date": "2026-12-03",
    "displayDate": "Dec 3, 2026",
    "readingTime": "4 min read",
    "wordCount": 621,
    "image": "https://tse1.mm.bing.net/th?q=home%20NAS%20photo%20media%20server%20desk&w=948&h=548&c=7",
    "imageAlt": "Home NAS storage and self-hosted photo media library workstation",
    "tags": [
      "Self-Hosting",
      "Media",
      "Backups"
    ],
    "toc": [
      {
        "id": "pick-the-right-tool-for-photos-vs-video-libraries",
        "title": "Pick the Right Tool for Photos vs. Video Libraries",
        "level": 2
      },
      {
        "id": "separate-database-speed-from-bulk-storage",
        "title": "Separate Database Speed From Bulk Storage",
        "level": 2
      },
      {
        "id": "enable-hardware-transcoding-without-overbuying",
        "title": "Enable Hardware Transcoding Without Overbuying",
        "level": 2
      },
      {
        "id": "protect-photos-with-a-real-3-2-1-backup-rule",
        "title": "Protect Photos With a Real 3-2-1 Backup Rule",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "is-immich-ready-to-replace-google-photos-or-icloud-photos",
        "title": "Is Immich ready to replace Google Photos or iCloud Photos?",
        "level": 3
      },
      {
        "id": "does-a-raid-mirror-replace-backups-for-a-photo-server",
        "title": "Does a RAID mirror replace backups for a photo server?",
        "level": 3
      },
      {
        "id": "can-i-stream-my-jellyfin-library-outside-my-home-safely",
        "title": "Can I stream my Jellyfin library outside my home safely?",
        "level": 3
      }
    ],
    "faqs": [
      {
        "question": "Is Immich ready to replace Google Photos or iCloud Photos?",
        "answer": "Immich offers mobile auto-upload, shared albums, and rapid search that closely match cloud photo apps. Still, because photos are irreplaceable, always pair Immich with automated 3-2-1 backups to an external drive and encrypted off-site storage."
      },
      {
        "question": "Does a RAID mirror replace backups for a photo server?",
        "answer": "No. RAID keeps your library online if one hard drive fails, but it immediately mirrors accidental deletions, software bugs, or ransomware across both drives. Always keep versioned, off-server backups."
      },
      {
        "question": "Can I stream my Jellyfin library outside my home safely?",
        "answer": "Yes. Use a mesh VPN like Tailscale on laptops and phones for private access, or place Jellyfin behind a hardened HTTPS reverse proxy with strong passwords and rate limiting if family TVs need direct domain access."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">Family photos and home videos are the hardest digital assets to replace—and the fastest way to outgrow monthly cloud storage tiers. Modern self-hosted photo and media libraries now match commercial apps for timeline speed, mobile auto-backup, and TV streaming while keeping originals stored on drives you own.</p>\n<h2 id=\"pick-the-right-tool-for-photos-vs-video-libraries\">Pick the Right Tool for Photos vs. Video Libraries</h2>\n<p>Photos and long-form video libraries have completely different indexing and playback needs. Trying to force one tool to handle both usually leads to clunky browsing:</p>\n<ul><li><strong>For smartphone photos &amp; family albums (Immich):</strong> Delivers instant timeline scrubbing, background iOS/Android camera backup, facial clustering, map view, and shared partner libraries.</li><li><strong>For movies, shows, and home video archives (Jellyfin):</strong> Handles Smart TV apps, subtitles, multi-user profiles, parental controls, and hardware-accelerated video transcoding cleanly.</li></ul>\n<div class=\"table-wrap\"><table><thead><tr><th>Media Type</th><th>Top Self-Hosted Pick</th><th>Key Hardware Requirement</th><th>Killer Feature</th></tr></thead><tbody><tr><td>Mobile Photos &amp; Clips</td><td>Immich</td><td>SSD for database &amp; thumbnails + HDD/NAS for originals</td><td>Background mobile sync + map &amp; face search</td></tr><tr><td>Movies, TV &amp; Home Video</td><td>Jellyfin</td><td>Intel Quick Sync (iGPU) or NVIDIA GPU for transcoding</td><td>Native Apple TV, Roku, Android TV, and web apps</td></tr><tr><td>Music &amp; Audiobooks</td><td>Navidrome / Audiobookshelf</td><td>Minimal CPU/RAM; standard storage</td><td>Gapless streaming and bookmark sync</td></tr></tbody></table></div>\n<h2 id=\"separate-database-speed-from-bulk-storage\">Separate Database Speed From Bulk Storage</h2>\n<p>A smooth photo timeline depends on where thumbnails and databases live, not just raw terabytes of hard-drive space.</p>\n<ol><li><strong>Put app databases and thumbnails on an NVMe SSD:</strong> Scrolling back five years of family photos feels instantaneous when Postgres and thumbnail caches sit on solid-state storage.</li><li><strong>Store original RAWs, HEICs, and MKV files on mirrored spinning drives or a NAS:</strong> High-capacity SATA HDDs remain far cheaper per terabyte for archival media.</li><li><strong>Use human-readable storage templates (optional):</strong> Immich lets you organize uploaded photos into clean <code>Year/Month/Filename</code> folders so your originals remain easy to browse even without the app running.</li></ol>\n<h2 id=\"enable-hardware-transcoding-without-overbuying\">Enable Hardware Transcoding Without Overbuying</h2>\n<p>If your family streams 4K videos to phones over hotel Wi-Fi, your server often needs to shrink bitrate on the fly (<strong>transcoding</strong>). Software transcoding pegs CPU cores at 100%, whereas a modern Intel processor with <strong>Quick Sync Video (iGPU)</strong> handles multiple 1080p/4K streams effortlessly at under 15 watts.</p>\n<p>In Docker, pass <code>/dev/dri</code> into your Jellyfin container and enable Intel QSV or VA-API inside the Playback settings dashboard—no discrete gaming GPU required.</p>\n<h2 id=\"protect-photos-with-a-real-3-2-1-backup-rule\">Protect Photos With a Real 3-2-1 Backup Rule</h2>\n<p>Never delete photos from phones after self-hosted upload until your backup rule is running cleanly:</p>\n<ul><li><strong>3 copies of your data:</strong> Live server library + local backup + off-site copy.</li><li><strong>2 different media types:</strong> Server RAID/mirror + external USB drive or separate NAS.</li><li><strong>1 off-site copy:</strong> Encrypted nightly sync (using <code>restic</code> or <code>borg</code>) to cloud object storage or a relative’s NAS over Tailscale.</li></ul>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Combining Immich for mobile photo backup with Jellyfin for TV and movie streaming creates a fast, private household media hub. Keep databases on SSD, originals on high-capacity storage, and test an encrypted off-site restore before retiring cloud subscriptions.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"is-immich-ready-to-replace-google-photos-or-icloud-photos\">Is Immich ready to replace Google Photos or iCloud Photos?</h3>\n<p>Immich offers mobile auto-upload, shared albums, and rapid search that closely match cloud photo apps. Still, because photos are irreplaceable, always pair Immich with automated 3-2-1 backups to an external drive and encrypted off-site storage.</p>\n<h3 id=\"does-a-raid-mirror-replace-backups-for-a-photo-server\">Does a RAID mirror replace backups for a photo server?</h3>\n<p>No. RAID keeps your library online if one hard drive fails, but it immediately mirrors accidental deletions, software bugs, or ransomware across both drives. Always keep versioned, off-server backups.</p>\n<h3 id=\"can-i-stream-my-jellyfin-library-outside-my-home-safely\">Can I stream my Jellyfin library outside my home safely?</h3>\n<p>Yes. Use a mesh VPN like Tailscale on laptops and phones for private access, or place Jellyfin behind a hardened HTTPS reverse proxy with strong passwords and rate limiting if family TVs need direct domain access.</p>",
    "popularRank": 3
  },
  {
    "id": "art-09",
    "slug": "docker-troubleshooting-for-homelabs",
    "title": "Docker Troubleshooting for Homelabs: Fast Fix Playbook",
    "subtitle": "Fix common homelab Docker issues systematically: inspect logs, exit codes, volume permissions, bridge networking, and DNS without wiping containers blindly.",
    "excerpt": "When a self-hosted app refuses to start or disappears after an update, guessing at `docker compose down` and `up` rarely reveals why it broke. A calm, five-minute diagnostic sequence separates image bugs, permission mismatches, port conflicts, and Docker networking mistakes before you touch persistent data.",
    "description": "Fix common homelab Docker issues systematically: inspect logs, exit codes, volume permissions, bridge networking, and DNS without wiping containers blindly.",
    "keyword": "docker troubleshooting for homelabs",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Automation & Infrastructure Desk",
      "bio": "Engineering guides focused on reliable self-hosted workflows, reverse proxies, and production diagnostics."
    },
    "date": "2026-12-03",
    "displayDate": "Dec 3, 2026",
    "readingTime": "4 min read",
    "wordCount": 679,
    "image": "https://tse1.mm.bing.net/th?q=Docker%20container%20logs%20terminal%20homelab&w=948&h=548&c=7",
    "imageAlt": "Docker container logs and diagnostic terminal in a homelab environment",
    "tags": [
      "Docker",
      "Homelab",
      "Troubleshooting"
    ],
    "toc": [
      {
        "id": "start-with-status-exit-codes-and-logs",
        "title": "Start With Status, Exit Codes, and Logs",
        "level": 2
      },
      {
        "id": "fix-volume-permission-and-path-mistakes",
        "title": "Fix Volume Permission and Path Mistakes",
        "level": 2
      },
      {
        "id": "debug-container-to-container-networking-and-dns",
        "title": "Debug Container-to-Container Networking and DNS",
        "level": 2
      },
      {
        "id": "prevent-disk-exhaustion-from-dangling-images",
        "title": "Prevent Disk Exhaustion From Dangling Images",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "why-does-my-container-lose-its-settings-whenever-i-update-it",
        "title": "Why does my container lose its settings whenever I update it?",
        "level": 3
      },
      {
        "id": "is-it-safe-to-run-docker-system-prune-a-volumes-when-troubleshooting",
        "title": "Is it safe to run `docker system prune -a --volumes` when troubleshooting?",
        "level": 3
      },
      {
        "id": "why-can-one-container-not-reach-another-by-container-name",
        "title": "Why can one container not reach another by container name?",
        "level": 3
      }
    ],
    "faqs": [
      {
        "question": "Why does my container lose its settings whenever I update it?",
        "answer": "Its configuration directory is not mounted to a persistent host path or named Docker volume. Check the image documentation for the exact internal data path (such as /config or /app/data) and map it in compose.yml."
      },
      {
        "question": "Is it safe to run `docker system prune -a --volumes` when troubleshooting?",
        "answer": "Avoid --volumes during troubleshooting. Removing unused volumes can permanently delete databases or uploads belonging to any stopped container. Use docker image prune only after confirming which containers are running."
      },
      {
        "question": "Why can one container not reach another by container name?",
        "answer": "Docker’s embedded DNS only resolves service names on **user-defined bridge networks**, not the legacy default bridge network. Declare a named network in compose.yml or attach both stacks to a shared external network."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">When a self-hosted app refuses to start or disappears after an update, guessing at <code>docker compose down</code> and <code>up</code> rarely reveals why it broke. A calm, five-minute diagnostic sequence separates image bugs, permission mismatches, port conflicts, and Docker networking mistakes before you touch persistent data.</p>\n<h2 id=\"start-with-status-exit-codes-and-logs\">Start With Status, Exit Codes, and Logs</h2>\n<p>Every container leaves clear evidence when it crashes. Before editing your <code>compose.yml</code>, inspect the container’s exit code and last 100 log lines:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Read-only Docker inspection commands</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker ps -a\ndocker inspect --format=&#x27;{{.State.Status}} | ExitCode={{.State.ExitCode}} | OOMKilled={{.State.OOMKilled}}&#x27; &lt;container&gt;\ndocker logs --tail 100 --timestamps &lt;container&gt;</code></pre></div>\n<div class=\"table-wrap\"><table><thead><tr><th>Symptom or Exit Code</th><th>Likely Cause</th><th>First Fix to Check</th></tr></thead><tbody><tr><td><code>OOMKilled=true</code> (Exit <code>137</code>)</td><td>Container exceeded memory or host RAM</td><td>Check <code>free -h</code>, raise <code>mem_limit</code>, or add swap</td></tr><tr><td>Exit <code>1</code> right at startup</td><td>Missing <code>.env</code> variable or invalid config syntax</td><td>Compare <code>docker compose config</code> against docs</td></tr><tr><td><code>Permission denied</code> in logs</td><td>Host volume owned by root vs container <code>PUID</code>/<code>PGID</code></td><td>Match <code>chown</code> on host folder or set <code>user:</code></td></tr><tr><td><code>Bind for 0.0.0.0:8080 failed</code></td><td>Another container or host daemon uses that port</td><td>Run <code>ss -lntp</code> and remap the host port</td></tr><tr><td><code>Connection refused</code> between apps</td><td>Container tries to reach <code>localhost</code> instead of service name</td><td>Put both services on the same Docker network</td></tr></tbody></table></div>\n<h2 id=\"fix-volume-permission-and-path-mistakes\">Fix Volume Permission and Path Mistakes</h2>\n<p>Permission errors account for nearly half of homelab container failures—especially with media apps, Paperless-ngx, and databases. Inside a container, an application often runs as a non-root UID (such as <code>1000:1000</code> or <code>999:999</code>), while the host directory you created with <code>sudo mkdir</code> belongs to <code>root:root</code>.</p>\n<ol><li>Check the numeric UID/GID expected by the image (<code>PUID</code>/<code>PGID</code> environment variables or <code>user:</code> directive).</li><li>Inspect the host folder ownership with <code>ls -ln /path/to/data</code>.</li><li>Align ownership cleanly instead of running <code>chmod 777</code> across sensitive data folders.</li></ol>\n<p>Also verify that you are using <strong>named volumes</strong> or <strong>explicit bind mounts</strong> for database directories. Anonymous volumes or missing mounts are the top reason configurations reset after recreating a container.</p>\n<h2 id=\"debug-container-to-container-networking-and-dns\">Debug Container-to-Container Networking and DNS</h2>\n<p>Inside Docker Compose, <code>localhost</code> inside Container A refers only to Container A itself—never to a database in Container B or a service on the host.</p>\n<ul><li><strong>Use Compose service names:</strong> If your Postgres service is named <code>db</code>, point your app’s <code>DB_HOST</code> to <code>db</code>, not <code>127.0.0.1</code>.</li><li><strong>Attach shared proxies explicitly:</strong> If Traefik, Caddy, or Nginx Proxy Manager sits in a separate Compose file, both stacks must attach to a shared external Docker bridge network.</li><li><strong>Test inside the failing container:</strong> Verify DNS resolution and port reachability directly from the app container rather than from the host shell:</li></ul>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Test internal Docker DNS and port reachability</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker exec -it &lt;app-container&gt; sh -c &quot;getent hosts db &amp;&amp; nc -zv db 5432&quot;</code></pre></div>\n<h2 id=\"prevent-disk-exhaustion-from-dangling-images\">Prevent Disk Exhaustion From Dangling Images</h2>\n<p>Over months of updates, unused Docker images, stopped containers, and build caches silently fill small homelab SSDs until databases fail to write. Check <code>docker system df</code> monthly and prune unused images safely with <code>docker image prune -f</code>—<strong>never run <code>docker volume prune</code> without verifying what unattached volumes contain first</strong>.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Reliable Docker troubleshooting for homelabs comes down to reading exit codes and logs first, matching host volume permissions cleanly, connecting services over shared Docker networks by name, and keeping host disk space healthy.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"why-does-my-container-lose-its-settings-whenever-i-update-it\">Why does my container lose its settings whenever I update it?</h3>\n<p>Its configuration directory is not mounted to a persistent host path or named Docker volume. Check the image documentation for the exact internal data path (such as <code>/config</code> or <code>/app/data</code>) and map it in <code>compose.yml</code>.</p>\n<h3 id=\"is-it-safe-to-run-docker-system-prune-a-volumes-when-troubleshooting\">Is it safe to run <code>docker system prune -a --volumes</code> when troubleshooting?</h3>\n<p>Avoid <code>--volumes</code> during troubleshooting. Removing unused volumes can permanently delete databases or uploads belonging to any stopped container. Use <code>docker image prune</code> only after confirming which containers are running.</p>\n<h3 id=\"why-can-one-container-not-reach-another-by-container-name\">Why can one container not reach another by container name?</h3>\n<p>Docker’s embedded DNS only resolves service names on <strong>user-defined bridge networks</strong>, not the legacy default <code>bridge</code> network. Declare a named network in <code>compose.yml</code> or attach both stacks to a shared external network.</p>",
    "popularRank": 4
  },
  {
    "id": "art-10",
    "slug": "small-business-automation-without-code",
    "title": "Small-Business Automation Without Code: Practical Workflows",
    "subtitle": "Build reliable small-business automation without code. Automate client intake, invoice reminders, document filing, and notifications while avoiding fragile workflows.",
    "excerpt": "Small business owners rarely suffer from a lack of software—they suffer from copying the same customer details between forms, spreadsheets, calendars, and invoicing tools ten times a day. Small-business automation without code connects those tools cleanly in the background so teams spend time serving customers rather than re-typing emails.",
    "description": "Build reliable small-business automation without code. Automate client intake, invoice reminders, document filing, and notifications while avoiding fragile workflows.",
    "keyword": "small-business automation without code",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Business Workflow Desk",
      "bio": "No-code operations, lead intake pipelines, and practical automation guardrails for small teams."
    },
    "date": "2026-12-02",
    "displayDate": "Dec 2, 2026",
    "readingTime": "4 min read",
    "wordCount": 672,
    "image": "https://tse1.mm.bing.net/th?q=small%20business%20workflow%20automation%20laptop&w=948&h=548&c=7",
    "imageAlt": "Small business visual workflow automation dashboard on laptop",
    "tags": [
      "Automation",
      "Small Business",
      "No-Code"
    ],
    "toc": [
      {
        "id": "start-with-high-friction-repetitive-tasks",
        "title": "Start With High-Friction Repetitive Tasks",
        "level": 2
      },
      {
        "id": "pick-visual-tools-that-grow-with-you",
        "title": "Pick Visual Tools That Grow With You",
        "level": 2
      },
      {
        "id": "design-guardrails-so-automation-never-embarrasses-you",
        "title": "Design Guardrails So Automation Never Embarrasses You",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "what-is-the-easiest-automation-for-a-small-business-to-build-first",
        "title": "What is the easiest automation for a small business to build first?",
        "level": 3
      },
      {
        "id": "should-i-use-zapier-make-or-self-hosted-n8n-without-coding",
        "title": "Should I use Zapier, Make, or self-hosted n8n without coding?",
        "level": 3
      },
      {
        "id": "how-do-i-keep-an-automated-workflow-from-sending-emails-twice",
        "title": "How do I keep an automated workflow from sending emails twice?",
        "level": 3
      }
    ],
    "faqs": [
      {
        "question": "What is the easiest automation for a small business to build first?",
        "answer": "Connect your website inquiry or booking form to a central tracker (like a spreadsheet or CRM) and trigger a fast, helpful confirmation email plus an internal team alert. It takes under an hour to set up and immediately prevents lost leads."
      },
      {
        "question": "Should I use Zapier, Make, or self-hosted n8n without coding?",
        "answer": "Zapier is fastest for quick one-off connections with minimal setup. Make and n8n give stronger visual branching and lower costs as volume grows—and n8n lets technical partners or simple app dashboards host workflows privately on your own server."
      },
      {
        "question": "How do I keep an automated workflow from sending emails twice?",
        "answer": "Store a unique identifier (such as the form submission ID or invoice number) in your sheet or database, and add a filter step at the start of the workflow that stops immediately if that ID was already processed."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">Small business owners rarely suffer from a lack of software—they suffer from copying the same customer details between forms, spreadsheets, calendars, and invoicing tools ten times a day. Small-business automation without code connects those tools cleanly in the background so teams spend time serving customers rather than re-typing emails.</p>\n<h2 id=\"start-with-high-friction-repetitive-tasks\">Start With High-Friction Repetitive Tasks</h2>\n<p>Do not automate rare edge cases first. Look for boring, standardized handoffs that happen every day and follow clear rules:</p>\n<ol><li><strong>Lead &amp; Client Intake:</strong> When someone submits a website contact form, automatically create a CRM/spreadsheet row, send a polite confirmation email, and notify the right team channel.</li><li><strong>Appointment Prep &amp; Follow-Up:</strong> When a consultation is booked, create a client folder, attach intake notes, and trigger a post-call feedback link 24 hours later.</li><li><strong>Invoice &amp; Receipt Filing:</strong> Save PDF vendor bills from email attachments straight into organized accounting folders (<code>Year/Month/Vendor</code>) with Paperless-ngx or cloud drive rules.</li><li><strong>Overdue Payment Nudges:</strong> Send a friendly reminder email three days after an invoice passes due—only if the invoice status is still marked unpaid.</li></ol>\n<div class=\"table-wrap\"><table><thead><tr><th>Workflow</th><th>Trigger</th><th>Automated Actions</th><th>Estimated Time Saved</th></tr></thead><tbody><tr><td>New Client Onboarding</td><td>Web form submitted</td><td>Create folder + CRM entry + welcome email + task</td><td>15–20 min per client</td></tr><tr><td>Bookkeeping Receipt Sync</td><td>Email with PDF invoice</td><td>Extract vendor/date + save to accounting drive</td><td>2–3 hrs per month</td></tr><tr><td>Quote Follow-Up</td><td>Proposal sent &amp; unsigned after 4 days</td><td>Draft reminder or notify account owner</td><td>Higher close consistency</td></tr><tr><td>Support Triage</td><td>Ticket or email arrives</td><td>Tag urgency + route to Slack/Teams + auto-acknowledge</td><td>Faster response SLA</td></tr></tbody></table></div>\n<h2 id=\"pick-visual-tools-that-grow-with-you\">Pick Visual Tools That Grow With You</h2>\n<p>You do not need to write Python or JavaScript to build resilient automations. Visual workflow tools let you wire triggers and actions like flowcharts:</p>\n<ul><li><strong>Built-in platform rules:</strong> Start with native automations inside tools you already pay for (calendar scheduling links, email rules, accounting recurring invoices) before adding third-party glue.</li><li><strong>Visual workflow platforms (n8n, Make, Zapier):</strong> Use visual builders when connecting two or three separate apps—for example, sending website form submissions into a database and messaging app. Self-hosted n8n is especially attractive for cost control and privacy once monthly task volume climbs.</li></ul>\n<h2 id=\"design-guardrails-so-automation-never-embarrasses-you\">Design Guardrails So Automation Never Embarrasses You</h2>\n<p>Unchecked automation can send duplicate invoices or half-finished emails if you skip basic safeguards. Follow four practical rules before turning any workflow live:</p>\n<ul><li><strong>Keep humans in the loop for external money or sensitive replies:</strong> Have the workflow create a <strong>Draft</strong> email or ask for a one-click Slack approval before sending custom quotes or refunds.</li><li><strong>Deduplicate using unique IDs:</strong> Check whether a lead email or invoice ID already exists before creating a new record so webhook retries never create duplicates.</li><li><strong>Add an error notification path:</strong> Route failed workflow runs to a dedicated alert email or chat channel so silent failures never go unnoticed for weeks.</li><li><strong>Document every workflow in one shared page:</strong> Record what triggers it, which accounts own the API keys, and how to pause it in an emergency.</li></ul>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Small-business automation without code works best when you start with simple, repeatable handoffs like client intake and receipt filing, verify duplicates cleanly, and keep human sign-off on high-stakes customer communication.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"what-is-the-easiest-automation-for-a-small-business-to-build-first\">What is the easiest automation for a small business to build first?</h3>\n<p>Connect your website inquiry or booking form to a central tracker (like a spreadsheet or CRM) and trigger a fast, helpful confirmation email plus an internal team alert. It takes under an hour to set up and immediately prevents lost leads.</p>\n<h3 id=\"should-i-use-zapier-make-or-self-hosted-n8n-without-coding\">Should I use Zapier, Make, or self-hosted n8n without coding?</h3>\n<p>Zapier is fastest for quick one-off connections with minimal setup. Make and n8n give stronger visual branching and lower costs as volume grows—and n8n lets technical partners or simple app dashboards host workflows privately on your own server.</p>\n<h3 id=\"how-do-i-keep-an-automated-workflow-from-sending-emails-twice\">How do I keep an automated workflow from sending emails twice?</h3>\n<p>Store a unique identifier (such as the form submission ID or invoice number) in your sheet or database, and add a filter step at the start of the workflow that stops immediately if that ID was already processed.</p>",
    "popularRank": 5
  },
  {
    "id": "art-11",
    "slug": "n8n-webhook-413-payload-too-large",
    "title": "n8n webhook 413 Payload Too Large: find limit, fix safely",
    "subtitle": "Diagnose which layer returned an n8n webhook 413 Payload Too Large, then apply the smallest safe limit fix or move large uploads elsewhere securely.",
    "excerpt": "HTTP 413 Payload Too Large means a component rejected a request because its body exceeded a configured limit. With an n8n webhook, that component could be n8n, a reverse proxy, a managed platform, or another service. Use the response, route, and logs to find it. Then raise only the smallest relevant finite limit, or move large uploads elsewhere.",
    "description": "Diagnose which layer returned an n8n webhook 413 Payload Too Large, then apply the smallest safe limit fix or move large uploads elsewhere securely.",
    "keyword": "n8n webhook 413 payload too large",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Automation & Infrastructure Desk",
      "bio": "Engineering guides focused on reliable self-hosted workflows, reverse proxies, and production diagnostics."
    },
    "date": "2026-12-01",
    "displayDate": "Dec 1, 2026",
    "readingTime": "7 min read",
    "wordCount": 1583,
    "image": "https://tse1.mm.bing.net/th?q=n8n%20webhook%20workflow%20on%20laptop&w=948&h=548&c=7",
    "imageAlt": "n8n webhook workflow debugging on a laptop",
    "tags": [
      "Webhooks"
    ],
    "toc": [
      {
        "id": "what-you-observe",
        "title": "What you observe",
        "level": 2
      },
      {
        "id": "before-you-start-locate-the-rejecting-layer",
        "title": "Before you start: locate the rejecting layer",
        "level": 2
      },
      {
        "id": "fix-the-layer-that-rejected-the-request",
        "title": "Fix the layer that rejected the request",
        "level": 2
      },
      {
        "id": "reduce-the-payload-or-move-the-file-transfer",
        "title": "Reduce the payload or move the file transfer",
        "level": 2
      },
      {
        "id": "verify-the-fix-without-accepting-unsafe-uploads",
        "title": "Verify the fix without accepting unsafe uploads",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "does-an-http-413-always-come-from-n8n",
        "title": "Does an HTTP 413 always come from n8n?",
        "level": 3
      },
      {
        "id": "why-does-a-small-json-webhook-work-while-a-file-upload-fails",
        "title": "Why does a small JSON webhook work while a file upload fails?",
        "level": 3
      },
      {
        "id": "should-i-make-the-n8n-webhook-payload-limit-unlimited",
        "title": "Should I make the n8n webhook payload limit unlimited?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Does an HTTP 413 always come from n8n?",
        "answer": "No. Nginx, Apache, Traefik, a CDN, load balancer, managed platform, n8n, or the remote API can return it. Response headers, branded error pages, proxy logs, and n8n logs help locate the refusal. If n8n has no log entry, the request probably stopped earlier."
      },
      {
        "question": "Why does a small JSON webhook work while a file upload fails?",
        "answer": "A small request proves only that routing and authentication work. Multipart boundaries, binary fields, base64 encoding, field names, and file content increase the effective request size. Test the actual upload format and check every proxy, platform, and n8n limit on that route."
      },
      {
        "question": "Should I make the n8n webhook payload limit unlimited?",
        "answer": "No. Use a finite limit that fits the workflow. Authenticate the endpoint, validate content, and apply timeouts and rate limits. For larger files, use object storage or a pre-signed upload URL."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">HTTP 413 Payload Too Large means a component rejected a request because its body exceeded a configured limit. With an n8n webhook, that component could be n8n, a reverse proxy, a managed platform, or another service. Use the response, route, and logs to find it. Then raise only the smallest relevant finite limit, or move large uploads elsewhere.</p>\n<h2 id=\"what-you-observe\">What you observe</h2>\n<p>A webhook that worked before may return 413 when the request gets larger. A small JSON request can succeed while a multipart form, binary upload, base64 value, or large JSON array fails. The status code alone doesn&#x27;t identify the rejecting layer.</p>\n<p>A request may pass through DNS, a CDN or WAF, a load balancer, a managed platform, a reverse proxy, and n8n. If an n8n HTTP Request node receives 413 from another service, that remote service rejected n8n&#x27;s outgoing request. Changing an inbound webhook setting won&#x27;t fix it.</p>\n<p>Self-hosted n8n can also reject large data internally. The caller may not always receive a clean 413. In a report using n8n 2.41.5 behind Nginx, Nginx returned an HTML 413 before n8n logged the request. An n8n webhook limit instead produced HTTP 500 for the caller and a related server-log error. Treat 413 as a symptom, not proof of the source.</p>\n<h2 id=\"before-you-start-locate-the-rejecting-layer\">Before you start: locate the rejecting layer</h2>\n<p>First, identify which component rejected the request. Save the current configuration and capture the complete response. A proxy-branded HTML page, a Server header naming a proxy, or a platform-specific error page can help. Avoid repeated large-file retries during diagnosis. They can fill logs or trigger rate limits.</p>\n<ol><li>Map the route used by the sender. Identify the hostname and DNS target. Then check for a CDN, WAF, load balancer, ingress controller, managed platform, Nginx, Apache HTTP Server, Traefik, or another proxy.</li><li>Confirm which container, pod, or n8n instance should receive the webhook. A Docker or Kubernetes memory setting isn&#x27;t the same as an HTTP body-size limit.</li><li>Send a harmless small JSON request with the expected authentication. This confirms routing and credentials. It doesn&#x27;t prove that multipart or binary requests are allowed.</li><li>Compare access and application logs for the same request. If a proxy records 413 and n8n has no matching entry, a proxy or platform stopped the request first. If n8n logs a body-size error, inspect its current payload setting. If only an HTTP Request node reports 413, inspect the remote API&#x27;s response headers and documentation.</li></ol>\n<div class=\"table-wrap\"><table><thead><tr><th>Evidence</th><th>Likely rejecting layer</th><th>Next check</th></tr></thead><tbody><tr><td>Proxy-branded HTML 413</td><td>Nginx, Apache, Traefik, CDN, or ingress</td><td>Proxy and platform logs</td></tr><tr><td>No n8n log entry</td><td>Component before n8n</td><td>Reverse proxy, load balancer, or host</td></tr><tr><td>n8n error in the server log</td><td>n8n runtime</td><td>Current n8n payload setting</td></tr><tr><td>413 inside an HTTP Request node</td><td>Remote API</td><td>That API&#x27;s request limit</td></tr><tr><td>Small JSON works, file upload fails</td><td>Format or body-size limit</td><td>Multipart, binary, and encoding size</td></tr></tbody></table></div>\n<p>Managed services may impose limits you can&#x27;t change. Check the current official documentation for the exact n8n Cloud plan, CDN, load balancer, Kubernetes ingress, Cloud Run, Azure, or other platform in the route. Record the old configuration. Confirm that you can reload or restart the affected service before editing it.</p>\n<h2 id=\"fix-the-layer-that-rejected-the-request\">Fix the layer that rejected the request</h2>\n<p>Change one setting at a time, beginning with the smallest relevant component. After each change, reload or restart only the required service. Then repeat the controlled check described in the next section.</p>\n<p>For self-hosted n8n, inspect the environment variables supported by your exact n8n version. Recent material identifies N8N_PAYLOAD_SIZE_MAX and reports a 16 MiB default in n8n 2.41.5. Another source describes N8N_MAX_PAYLOAD_SIZE and a different default. Because the names and defaults conflict, don&#x27;t copy either value blindly. Confirm the supported variable, unit, scope, and restart requirement in the current official n8n documentation for the deployed version.</p>\n<p>If Nginx is in front of n8n, inspect the active server and location block that proxies the webhook. The usual directive is client_max_body_size. In the reported Nginx setup, its default was 1 MB. Set a deliberate finite value in the correct virtual host, validate the configuration, and reload Nginx. If the reload fails or you changed another virtual host, the request will behave as before.</p>\n<p>For Apache HTTP Server, check LimitRequestBody in the active virtual host or directory configuration. For Traefik, inspect the middleware and entry point attached to the webhook router. The syntax depends on whether Traefik uses Docker labels, a file provider, Kubernetes IngressRoute, or another provider. Verify it against the current official documentation for that deployment.</p>\n<p>For another reverse proxy or ingress controller, check the body-size control on the active route. On a managed platform, check its maximum request body, timeout, proxy, and function or container limits. n8n Cloud doesn&#x27;t provide the same server-level access as a self-hosted instance. Check the current n8n Cloud documentation or support channel for the applicable limit.</p>\n<p>If the smallest relevant limit changes nothing, stop increasing limits. Return to the topology and logs. A different proxy, a platform ceiling, or a larger-than-measured request may be responsible.</p>\n<h2 id=\"reduce-the-payload-or-move-the-file-transfer\">Reduce the payload or move the file transfer</h2>\n<p>A file&#x27;s disk size isn&#x27;t necessarily its HTTP request size. JSON adds syntax and field names. Multipart forms add boundaries and part headers. Base64 turns binary data into text before JSON adds its structure. The receiving limit therefore applies to the complete encoded request, not only the original file.</p>\n<p>Reduce the request before raising limits:</p>\n<ul><li>Send only the fields the workflow needs.</li><li>Batch large record sets instead of posting one unbounded array.</li><li>Use compression only when the receiver supports the chosen encoding.</li><li>Avoid base64 when the receiving API accepts binary or multipart data directly.</li><li>Remove duplicated metadata and unused file content.</li></ul>\n<p>For a large file, upload it to object storage and send n8n a reference, such as a URL, object key, checksum, and metadata. A pre-signed upload URL lets the client upload without exposing permanent storage credentials. A separate upload service can handle authentication, virus scanning, file validation, and resumable or multipart uploads.</p>\n<p>If the receiving API rejects the request, use its documented chunked or multipart upload. You can also send bounded batches that fit its published constraints. Raising n8n&#x27;s limit doesn&#x27;t change the recipient&#x27;s limit.</p>\n<h2 id=\"verify-the-fix-without-accepting-unsafe-uploads\">Verify the fix without accepting unsafe uploads</h2>\n<p>Verify the change with controlled requests. Keep the new limit finite, test the real upload format, and check both logs and resource use. A successful small JSON request proves only that routing and authentication still work; it doesn&#x27;t prove that larger or different requests are safe.</p>\n<p>Don&#x27;t set the body limit to unlimited just to make the error disappear. Larger requests can increase memory use, execution data, proxy buffering, timeout risk, storage growth, and denial-of-service exposure.</p>\n<ol><li>Send the original small JSON request. Confirm that routing and authentication still work.</li><li>Send a controlled test body just below the intended finite limit. Use test data rather than sensitive files. Set the correct Content-Type.</li><li>Increase the body in small steps until you confirm the intended boundary. Stop if latency, memory use, timeouts, or error rates rise unexpectedly.</li><li>Test the real format separately. JSON, multipart form data, and binary requests can use different parsing paths and produce different effective sizes.</li><li>Check the response status, headers, body, proxy logs, n8n logs, execution data, and elapsed time. If the proxy still returns 413, inspect the active route and reload result. If n8n now receives the request but fails internally, stop raising the proxy limit. Troubleshoot n8n or workflow memory instead.</li><li>Repeat the test after the next service restart or deployment. This confirms that the setting isn&#x27;t only a temporary runtime change.</li></ol>\n<p>Before accepting larger uploads, keep these controls in place:</p>\n<ul><li>Set a finite maximum body size.</li><li>Require webhook authentication or a signed request.</li><li>Allow expected content types and validate file signatures, not only extensions.</li><li>Apply request timeouts, rate limits, and concurrency controls.</li><li>Enforce storage quotas and clean up abandoned uploads.</li><li>Scan or isolate untrusted files before downstream processing.</li><li>Prevent filenames, paths, and metadata from controlling storage locations.</li><li>Keep a rollback copy of the configuration and define when to revert.</li></ul>\n<p>If the upload is optional for the automation, the safer reversible choice is often to restore the smaller limit and move the files to object storage.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Start with the response, route, and logs to identify the rejecting layer. Make one finite, version-appropriate change there. Verify it with controlled requests. If large files become the webhook&#x27;s main purpose, use object storage or a dedicated upload service instead.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"does-an-http-413-always-come-from-n8n\">Does an HTTP 413 always come from n8n?</h3>\n<p>No. Nginx, Apache, Traefik, a CDN, load balancer, managed platform, n8n, or the remote API can return it. Response headers, branded error pages, proxy logs, and n8n logs help locate the refusal. If n8n has no log entry, the request probably stopped earlier.</p>\n<h3 id=\"why-does-a-small-json-webhook-work-while-a-file-upload-fails\">Why does a small JSON webhook work while a file upload fails?</h3>\n<p>A small request proves only that routing and authentication work. Multipart boundaries, binary fields, base64 encoding, field names, and file content increase the effective request size. Test the actual upload format and check every proxy, platform, and n8n limit on that route.</p>\n<h3 id=\"should-i-make-the-n8n-webhook-payload-limit-unlimited\">Should I make the n8n webhook payload limit unlimited?</h3>\n<p>No. Use a finite limit that fits the workflow. Authenticate the endpoint, validate content, and apply timeouts and rate limits. For larger files, use object storage or a pre-signed upload URL.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://flowtemplates.app/n8n-request-entity-too-large\" target=\"_blank\" rel=\"noopener noreferrer\">n8n 413 Request Entity Too Large: Which Limit You Hit</a> (flowtemplates.app)</li><li><a href=\"https://flowgenius.in/payload-size-limit\" target=\"_blank\" rel=\"noopener noreferrer\">How to Fix n8n webhook payload too large Error - flowgenius.in</a> (flowgenius.in)</li><li><a href=\"https://getflowkit.fr/en/blog/n8n-erreur-413-payload-trop-volumineux\" target=\"_blank\" rel=\"noopener noreferrer\">Fixing n8n error 413: payload too large | FlowKit</a> (getflowkit.fr)</li></ul>"
  },
  {
    "id": "art-12",
    "slug": "docker-ufw-firewall-ubuntu-fix",
    "title": "Docker bypassing UFW firewall Ubuntu fix: trace ports safely",
    "subtitle": "Docker bypassing UFW firewall Ubuntu fix: trace published ports, verify the forwarding path, and apply a narrow rule without breaking SSH or containers.",
    "excerpt": "Docker is usually not ignoring UFW; a published port can be destination-translated and sent through the kernel’s `FORWARD` path instead of the ordinary UFW `INPUT` path. Preserve SSH and capture the current state first, then use the narrowest durable fix: bind the port to `127.0.0.1` or a private address, restrict its source traffic, or add a controlled Docker-aware forwarding policy.",
    "description": "Docker bypassing UFW firewall Ubuntu fix: trace published ports, verify the forwarding path, and apply a narrow rule without breaking SSH or containers.",
    "keyword": "docker bypassing ufw firewall ubuntu fix",
    "category": "cybersecurity",
    "categoryLabel": "Cybersecurity",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Security & Systems Desk",
      "bio": "Practical Linux networking, container hardening, and zero-trust infrastructure playbooks."
    },
    "date": "2026-11-30",
    "displayDate": "Nov 30, 2026",
    "readingTime": "9 min read",
    "wordCount": 1878,
    "image": "https://tse1.mm.bing.net/th?q=Ubuntu%20Docker%20server%20terminal%20photo&w=948&h=548&c=7",
    "imageAlt": "Ubuntu Docker server terminal inspecting UFW firewall ports",
    "tags": [
      "Docker"
    ],
    "toc": [
      {
        "id": "why-the-container-is-reachable-despite-your-ufw-rule",
        "title": "Why the container is reachable despite your UFW rule",
        "level": 2
      },
      {
        "id": "before-changing-anything-protect-ssh-and-capture-the-current-state",
        "title": "Before changing anything, protect SSH and capture the current state",
        "level": 2
      },
      {
        "id": "trace-one-connection-from-the-client-to-the-container",
        "title": "Trace one connection from the client to the container",
        "level": 2
      },
      {
        "id": "apply-the-smallest-fix-for-the-exposure-you-actually-want",
        "title": "Apply the smallest fix for the exposure you actually want",
        "level": 2
      },
      {
        "id": "verify-the-fix-and-confirm-it-survives-redeployment",
        "title": "Verify the fix and confirm it survives redeployment",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "why-does-ufw-deny-port-not-block-my-docker-container",
        "title": "Why does `ufw deny PORT` not block my Docker container?",
        "level": 3
      },
      {
        "id": "what-is-the-safest-fix-for-a-container-that-should-only-be-used-locally",
        "title": "What is the safest fix for a container that should only be used locally?",
        "level": 3
      },
      {
        "id": "can-i-fix-this-by-flushing-iptables-or-disabling-ufw",
        "title": "Can I fix this by flushing iptables or disabling UFW?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Why does `ufw deny PORT` not block my Docker container?",
        "answer": "A published Docker port can be destination-translated and forwarded to the bridge, so the packet may not be governed by UFW’s ordinary INPUT rule. Check the published bind address and forwarding path first, then bind the port narrowly or apply a version-matched forwarding policy through a Docker-aware firewall hook."
      },
      {
        "question": "What is the safest fix for a container that should only be used locally?",
        "answer": "Bind the host side to 127.0.0.1, such as 127.0.0.1:8080:80, in the Docker or Compose declaration. Recreate the container and test from a genuinely separate network. A successful request from the host alone does not prove remote exposure."
      },
      {
        "question": "Can I fix this by flushing iptables or disabling UFW?",
        "answer": "No. Flushing rules can remove SSH access and Docker’s bridge networking, while disabling UFW hides the policy problem rather than narrowing exposure. Save the current state, preserve SSH, identify the active backend, and change only the specific bind or forwarding rule that controls the published port."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">Docker is usually not ignoring UFW; a published port can be destination-translated and sent through the kernel’s <code>FORWARD</code> path instead of the ordinary UFW <code>INPUT</code> path. Preserve SSH and capture the current state first, then use the narrowest durable fix: bind the port to <code>127.0.0.1</code> or a private address, restrict its source traffic, or add a controlled Docker-aware forwarding policy.</p>\n<h2 id=\"why-the-container-is-reachable-despite-your-ufw-rule\">Why the container is reachable despite your UFW rule</h2>\n<p>“Docker bypassing UFW” usually means the port is published through Docker’s bridge and forwarding rules, not that every UFW rule has failed. A declaration such as -p 8080:80 or ports: - &quot;8080:80&quot; commonly publishes the host port on all host addresses unless you specify a bind address. Docker then creates netfilter rules for destination translation and forwarding. This is Docker’s normal design, not proof that the application itself is listening on the public interface.</p>\n<p>A normal host service may be checked through the host’s INPUT path. An externally published container port can instead arrive on a network interface, be translated to the container’s bridge address, and traverse FORWARD. That is why ufw deny 8080 may not stop a Docker-published port when the Docker rules are processed outside the UFW input policy.</p>\n<p>Reproduce the exposure from a genuinely separate network, such as another server or a mobile connection:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">nc -vz SERVER_IP PORT\ncurl --connect-timeout 5 http://SERVER_IP:PORT</code></pre></div>\n<p>Use the command appropriate for the service. Testing from the host can mislead you because loopback traffic and local routing do not represent an Internet client. A port published on 0.0.0.0 is exposed by declaration, before UFW’s intended access policy is considered.</p>\n<p>Keep the layers separate: the application may be listening inside the container; Docker may publish it; Ubuntu may forward it; or AWS, Azure, Hetzner, a router, load balancer, or another upstream firewall may allow or block traffic before Ubuntu sees it.</p>\n<h2 id=\"before-changing-anything-protect-ssh-and-capture-the-current-state\">Before changing anything, protect SSH and capture the current state</h2>\n<p>Keep the current SSH session open and establish a second session before changing firewall or networking policy. Do not casually restart networking over remote SSH. Have a provider console, serial console, or another tested recovery route available if possible.</p>\n<p>Record the SSH port and current client address, and preserve the existing SSH allow rule. Then capture the relevant host, UFW, Docker, socket, interface, and route state:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">sudo ufw status verbose\nsudo ufw show raw\nsudo docker version\nsudo docker ps --format &#x27;table {{.Names}}\\t{{.Ports}}\\t{{.Networks}}&#x27;\nsudo docker network ls\nsudo ss -lntup\nip -br address\nip route\nsudo docker inspect CONTAINER_NAME</code></pre></div>\n<p>Replace CONTAINER_NAME with the actual container name. In docker ps, look for values such as 0.0.0.0:8080-&gt;80/tcp, [::]:8080-&gt;80/tcp, or 127.0.0.1:8080-&gt;80/tcp. The first forms indicate wildcard host exposure; the last restricts the published host side to loopback.</p>\n<p>Save the Compose file or docker run command that defines the port mapping. That declaration must be the source of truth, because recreating a container can undo a manual workaround. Before editing UFW, Docker, iptables, or nftables, record the current rules using the backend your installation uses. Ubuntu and Docker versions can differ in whether commands display iptables compatibility rules backed by nftables, so verify the active backend and the current official documentation for your installed versions in 2026.</p>\n<p>Do not flush iptables, nftables, UFW, or Docker chains as a first fix. A flush can remove SSH access and Docker’s required networking rules without giving you a reliable rollback.</p>\n<h2 id=\"trace-one-connection-from-the-client-to-the-container\">Trace one connection from the client to the container</h2>\n<p>Trace the same destination port from the host, a client that should be allowed, and a client that should be denied. The host result alone is not enough.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Check</th><th>Command or evidence</th><th>What it tells you</th></tr></thead><tbody><tr><td>Published bind</td><td>docker ps, Compose file, docker inspect</td><td>Which host address and port Docker exposes</td></tr><tr><td>Host socket</td><td>ss -lntup</td><td>Whether a host process is listening, and on which address</td></tr><tr><td>Container address</td><td>docker inspect</td><td>The bridge IP and container port</td></tr><tr><td>Packet interface</td><td>ip -br address, packet capture if needed</td><td>Whether traffic arrives on public, private, or loopback interface</td></tr><tr><td>Forwarding rules</td><td>ufw show raw, iptables/nftables inspection</td><td>Which chain sees translated traffic</td></tr><tr><td>Upstream result</td><td>Cloud or router logs and policy</td><td>Whether traffic is filtered before Ubuntu</td></tr><tr><td>Application result</td><td>Container logs and local request</td><td>Whether the service accepts the connection</td></tr></tbody></table></div>\n<p>Inspect the declaration first. A Compose entry like &quot;127.0.0.1:8080:80&quot; is materially different from &quot;8080:80&quot;. Then compare the host socket with the container mapping:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">sudo docker port CONTAINER_NAME\nsudo docker inspect -f &#x27;{{json .NetworkSettings.Ports}}&#x27; CONTAINER_NAME\nsudo ss -lntup | grep &#x27;:8080&#x27;\nsudo docker inspect -f &#x27;{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}&#x27; CONTAINER_NAME</code></pre></div>\n<p>Replace 8080 with the published port. If ss shows a wildcard Docker listener and an external client connects, the bind declaration already explains broad exposure. If there is no host listener but Docker’s published mapping exists, inspect Docker’s netfilter rules rather than assuming the application is unreachable.</p>\n<p>For a live trace, capture the relevant traffic while making one test connection from the separate client:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">sudo tcpdump -ni any &#x27;tcp port 8080&#x27;</code></pre></div>\n<p>If packets appear on the public interface, Ubuntu received them. If they never appear, inspect the AWS, Azure, Hetzner, router, load balancer, DNS target, and client-network controls. A cloud or upstream rule can permit or block traffic before Ubuntu sees it, so host counters alone do not prove Docker is responsible. If packets arrive and the container responds, compare the forwarding path and Docker chains with the UFW policy. Exact chain names and backend output vary by installation; identify the active path before writing a rule.</p>\n<figure class=\"article-inline-figure\"><img src=\"https://tse1.mm.bing.net/th?q=Ubuntu%20Docker%20server%20port%20terminal%20screenshot&amp;w=624&amp;h=352&amp;c=7\" alt=\"An Ubuntu server terminal shows a Docker container with a published port and firewall state.\" width=\"624\" height=\"352\" loading=\"lazy\" referrerpolicy=\"no-referrer\"><figcaption>An Ubuntu server terminal shows a Docker container with a published port and firewall state.</figcaption></figure>\n<h2 id=\"apply-the-smallest-fix-for-the-exposure-you-actually-want\">Apply the smallest fix for the exposure you actually want</h2>\n<p>Choose the correction from the intended audience for the service. Binding is usually the cleanest fix because it removes unwanted exposure from the Docker declaration.</p>\n<ol><li>If only the host should use the service, bind the published port to loopback.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Docker run</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker run -p 127.0.0.1:8080:80 IMAGE_NAME</code></pre></div>\n<p>For Compose, use the equivalent declaration:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Docker Compose</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-yaml\">services:\n  app:\n    ports:\n      - &quot;127.0.0.1:8080:80&quot;</code></pre></div>\n<p>Recreate the container through the normal deployment process. A host reverse proxy can then reach 127.0.0.1:8080, while remote clients cannot use that published port directly. Test from a separate network as well as from the host.</p>\n<ol start=\"2\"><li>If the service is needed on one private network, bind it to the host’s private address instead of 0.0.0.0.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Docker Compose</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-yaml\">services:\n  app:\n    ports:\n      - &quot;PRIVATE_HOST_IP:8080:80&quot;</code></pre></div>\n<p>Use the address shown by ip -br address. A private bind is not automatically safe if that network is shared or routed broadly, so restrict the private network’s source ranges at the cloud, router, or host layer.</p>\n<ol start=\"3\"><li>If the service is public but should accept only a small source set, apply source filtering at the layer that sees the packet. A cloud security group or provider firewall can be the first control; UFW or a Docker-aware forwarding policy can provide defense in depth. These controls are separate from Docker’s host rules.</li></ol>\n<p>The DOCKER-USER chain is a commonly used hook for filtering Docker-forwarded traffic before Docker’s own later rules. A controlled policy can allow required source addresses and drop the rest, but the exact commands depend on interface names, Docker networks, IPv4 versus IPv6, and whether the system uses iptables-nft or native nftables. Preserve an SSH exception, test during a maintenance window, and manage the policy through the UFW integration or configuration-management method used by the installation.</p>\n<p>Do not disable Docker’s networking rule management merely to make ufw status look complete. That can break published ports and bridge connectivity. If UFW must govern forwarded Docker traffic, use a documented, version-matched integration or a carefully reviewed DOCKER-USER/nftables policy. Stop and roll back if the allowed test client fails or the SSH session becomes unstable.</p>\n<h2 id=\"verify-the-fix-and-confirm-it-survives-redeployment\">Verify the fix and confirm it survives redeployment</h2>\n<p>Test from both sides of the intended boundary. Use a separate allowed client for a service that should remain reachable and a separate denied client for a source that must be blocked.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Test</th><th>Expected result</th></tr></thead><tbody><tr><td>Host or approved private client</td><td>Service responds when access is intended</td></tr><tr><td>Unapproved remote client</td><td>Connection is refused or times out according to the policy</td></tr><tr><td>Public address from the host</td><td>Interpret carefully; local routing is not an external test</td></tr><tr><td>Container-local request</td><td>Application still works inside its intended network</td></tr><tr><td>IPv4 and IPv6 clients, if enabled</td><td>Both follow the intended exposure policy</td></tr></tbody></table></div>\n<p>Record the result with nc or curl, and watch container logs during the test. Then restart the container and repeat. Recreate it from Compose or the deployment command, because a temporary rule or hand-edited container may disappear. After any planned Docker restart, repeat the tests. Also verify that UFW remains enabled and that the policy is loaded after an Ubuntu reboot.</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">sudo ufw status verbose\nsudo docker compose config\nsudo docker compose up -d\nsudo docker ps --format &#x27;table {{.Names}}\\t{{.Ports}}&#x27;\ncurl --connect-timeout 5 http://SERVER_IP:8080</code></pre></div>\n<p>Run curl from the appropriate client, not automatically from the server. For non-HTTP services, use the matching client or nc.</p>\n<p>If the change causes trouble, restore the previous port mapping in the deployment declaration and recreate the container. If you added a dedicated firewall rule, remove that exact rule with the same managed tool that created it, after confirming the SSH allow rule remains. Do not flush chains. If remote access is lost, use the provider console or out-of-band recovery route and restore the saved configuration.</p>\n<p>Escalate the investigation when packets never reach Ubuntu, IPv6 behaves differently, Docker’s displayed mappings conflict with socket output, or native nftables and compatibility iptables show different policies. Those symptoms point to an upstream firewall, another network namespace, an application proxy, or a backend-specific rule—not necessarily a UFW failure. Check the current official Docker, Ubuntu, UFW, and cloud-provider documentation for the installed versions before making backend-level changes.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Start with the published bind address and the client’s packet path. If the service should be local or private, change the deployment declaration to bind it to <code>127.0.0.1</code> or a specific private address; otherwise apply a narrowly scoped forwarding policy. Keep the SSH recovery path and repeat the tests after recreation, restart, and reboot.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"why-does-ufw-deny-port-not-block-my-docker-container\">Why does <code>ufw deny PORT</code> not block my Docker container?</h3>\n<p>A published Docker port can be destination-translated and forwarded to the bridge, so the packet may not be governed by UFW’s ordinary <code>INPUT</code> rule. Check the published bind address and forwarding path first, then bind the port narrowly or apply a version-matched forwarding policy through a Docker-aware firewall hook.</p>\n<h3 id=\"what-is-the-safest-fix-for-a-container-that-should-only-be-used-locally\">What is the safest fix for a container that should only be used locally?</h3>\n<p>Bind the host side to <code>127.0.0.1</code>, such as <code>127.0.0.1:8080:80</code>, in the Docker or Compose declaration. Recreate the container and test from a genuinely separate network. A successful request from the host alone does not prove remote exposure.</p>\n<h3 id=\"can-i-fix-this-by-flushing-iptables-or-disabling-ufw\">Can I fix this by flushing iptables or disabling UFW?</h3>\n<p>No. Flushing rules can remove SSH access and Docker’s bridge networking, while disabling UFW hides the policy problem rather than narrowing exposure. Save the current state, preserve SSH, identify the active backend, and change only the specific bind or forwarding rule that controls the published port.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://oneuptime.com/blog/post/2026-03-02-ufw-docker-fix-bypassing-ufw-ubuntu/view\" target=\"_blank\" rel=\"noopener noreferrer\">How to Configure UFW with Docker on Ubuntu (Fix Docker Bypassing UFW)</a> (oneuptime.com)</li><li><a href=\"https://gearflowlab.com/docker-bypassing-ufw-firewall-ubuntu\" target=\"_blank\" rel=\"noopener noreferrer\">UFW Docker Firewall Bypass Fix: 127.0.0.1 &amp; DOCKER-USER</a> (gearflowlab.com)</li></ul>"
  },
  {
    "id": "art-13",
    "slug": "coolify-503-no-available-server-fix",
    "title": "Coolify 503 No Available Server Fix: Find the Fault",
    "subtitle": "Fix the Coolify 503 no available server error safely by tracing Traefik, containers, ports, logs, and host resources, then verify real recovery.",
    "excerpt": "Coolify’s “503 no available server” usually means the reverse proxy received the HTTPS request but found no healthy application container to handle it. First, capture deployment, container, proxy, and host evidence. Then fix the cause, such as a stopped container, failed health check, wrong internal port, stale proxy state, or exhausted host resources. Avoid blindly restarting or redeploying.",
    "description": "Fix the Coolify 503 no available server error safely by tracing Traefik, containers, ports, logs, and host resources, then verify real recovery.",
    "keyword": "coolify 503 no available server fix",
    "category": "web-development",
    "categoryLabel": "Web Development",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Cloud & Routing Desk",
      "bio": "Troubleshooting guides for reverse proxies, TLS routing, and self-hosted PaaS deployments."
    },
    "date": "2026-11-29",
    "displayDate": "Nov 29, 2026",
    "readingTime": "9 min read",
    "wordCount": 1982,
    "image": "https://tse1.mm.bing.net/th?q=Coolify%20deployment%20dashboard%20server&w=948&h=548&c=7",
    "imageAlt": "Coolify deployment dashboard and server routing overview",
    "tags": [
      "Coolify"
    ],
    "toc": [
      {
        "id": "what-the-503-means",
        "title": "What the 503 means",
        "level": 2
      },
      {
        "id": "before-you-start-capture-evidence",
        "title": "Before you start: capture evidence",
        "level": 2
      },
      {
        "id": "trace-the-request-before-changing-anything",
        "title": "Trace the request before changing anything",
        "level": 2
      },
      {
        "id": "apply-the-smallest-reversible-repair",
        "title": "Apply the smallest reversible repair",
        "level": 2
      },
      {
        "id": "wrong-internal-port-or-bind-address",
        "title": "Wrong internal port or bind address",
        "level": 3
      },
      {
        "id": "failed-health-check",
        "title": "Failed health check",
        "level": 3
      },
      {
        "id": "stopped-or-crash-looping-container",
        "title": "Stopped or crash-looping container",
        "level": 3
      },
      {
        "id": "stale-proxy-configuration-or-docker-communication",
        "title": "Stale proxy configuration or Docker communication",
        "level": 3
      },
      {
        "id": "resource-exhaustion-or-an-unavailable-host",
        "title": "Resource exhaustion or an unavailable host",
        "level": 3
      },
      {
        "id": "verify-recovery-from-inside-and-outside",
        "title": "Verify recovery from inside and outside",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "can-i-fix-this-coolify-503-by-restarting-the-proxy",
        "title": "Can I fix this Coolify 503 by restarting the proxy?",
        "level": 3
      },
      {
        "id": "why-is-my-container-running-but-coolify-still-shows-no-available-server",
        "title": "Why is my container running but Coolify still shows no available server?",
        "level": 3
      },
      {
        "id": "should-i-disable-the-health-check-to-remove-the-503",
        "title": "Should I disable the health check to remove the 503?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Can I fix this Coolify 503 by restarting the proxy?",
        "answer": "Only restart the proxy when its logs point to stale routing or a Docker API communication problem. A restart will not fix a stopped container, failed health check, wrong internal port, full disk, or broken application configuration. Save the logs first, restart only the affected component, and test the public route immediately afterward."
      },
      {
        "question": "Why is my container running but Coolify still shows no available server?",
        "answer": "A running container may still be unusable. Its process may use the wrong port, bind only to 127.0.0.1, fail the health check, or belong to another domain or server. Compare the configured port, health state, listener, domain, selected server, and proxy logs before redeploying."
      },
      {
        "question": "Should I disable the health check to remove the 503?",
        "answer": "Use that only as a temporary diagnostic. If disabling it makes the route work, correct the health-check path, port, expected response, or missing tool, then restore a meaningful check. Leaving it disabled can send traffic to an application that runs but cannot serve requests."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">Coolify’s “503 no available server” usually means the reverse proxy received the HTTPS request but found no healthy application container to handle it. First, capture deployment, container, proxy, and host evidence. Then fix the cause, such as a stopped container, failed health check, wrong internal port, stale proxy state, or exhausted host resources. Avoid blindly restarting or redeploying.</p>\n<h2 id=\"what-the-503-means\">What the 503 means</h2>\n<p>A 503 usually means the request reached the proxy, commonly Traefik, but no healthy backend was available for the requested domain. The error does not prove that the application code is broken.</p>\n<p>The problem can be in several places:</p>\n<ul><li><strong>Proxy:</strong> The route is stale, the domain does not match, or the proxy cannot read Docker’s current state.</li><li><strong>Container:</strong> The deployment stopped, keeps restarting, or did not pass its health check.</li><li><strong>Application port:</strong> The process uses another port or listens only on 127.0.0.1, instead of an address reachable from the container network.</li><li><strong>Host:</strong> Docker cannot keep the container running because the server is unavailable or memory or disk is exhausted.</li></ul>\n<p>A valid DNS record and certificate only show that the request reached an HTTPS endpoint. They do not show that the application container answered it. The key question is whether the container is stopped, running but unhealthy, healthy but unreachable on the configured port, or healthy while the proxy has stale or incorrect routing.</p>\n<p>Do not redeploy first. A redeploy can replace the failed container and remove useful evidence. Record the current state, then make one reversible change at a time.</p>\n<h2 id=\"before-you-start-capture-evidence\">Before you start: capture evidence</h2>\n<p>Start with read-only checks. They show whether the failure is in deployment, the container, the proxy, or the host. Record the time, hostname, deployment name, and exact URL that returns the 503. Save screenshots or copy the relevant output.</p>\n<p>In Coolify, inspect the affected application and server:</p>\n<ul><li>Deployment status and the latest deployment log.</li><li>Container status and container logs.</li><li>Configured domain, selected server, HTTPS status, internal port, and health-check settings.</li><li>Maintenance Mode. If it is enabled intentionally, disable it only when maintenance is complete.</li><li>The selected server’s proxy logs. Coolify exposes them in the server’s proxy log view.</li></ul>\n<p>Check whether the container is running, healthy, unhealthy, or repeatedly restarting. A running container can still fail if its process has crashed, the health check fails, or the proxy cannot reach its listener.</p>\n<p>From an SSH session on the Coolify server, replace the placeholder with the container name or ID shown by Coolify. These commands inspect state; they do not restart the container.</p>\n<ol><li>Inspect the container state and recent output.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker ps -a --no-trunc\ndocker inspect &lt;container-name-or-id&gt;\ndocker logs --timestamps --tail=200 &lt;container-name-or-id&gt;</code></pre></div>\n<ol start=\"2\"><li>Check host capacity.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker system df\ndf -h\nfree -h\nuptime</code></pre></div>\n<ol start=\"3\"><li>Check listening ports on the host.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">ss -lntp</code></pre></div>\n<p>Preserve the proxy logs too. An old Docker API client error can mean that the proxy cannot communicate with Docker. A host-local localhost test does not prove that the public route works. The proxy may reach the application through a Docker network instead.</p>\n<h2 id=\"trace-the-request-before-changing-anything\">Trace the request before changing anything</h2>\n<p>Use the first failed check to choose the smallest repair. This sequence separates DNS and IP-family problems from HTTPS, proxy, container, application-port, and host-resource problems.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Observation</th><th>Likely layer</th><th>Next check</th></tr></thead><tbody><tr><td>DNS points elsewhere or one address fails</td><td>DNS or IP family</td><td>Compare A and AAAA records and test each address</td></tr><tr><td>HTTPS reaches a certificate but returns 503</td><td>Proxy-to-backend route</td><td>Read proxy logs and inspect container health</td></tr><tr><td>Container is stopped or restarting</td><td>Application or host</td><td>Read deployment and container logs</td></tr><tr><td>Container is healthy but the route fails</td><td>Port, domain, label, or proxy state</td><td>Compare Coolify settings with the process and proxy route</td></tr><tr><td>Health check is unhealthy</td><td>Health check or application response</td><td>Test the check inside the container</td></tr><tr><td>Proxy logs show Docker API errors</td><td>Proxy or Docker compatibility</td><td>Check current Coolify guidance for the installed version</td></tr><tr><td>Only IPv4 or IPv6 fails</td><td>DNS, firewall, or host routing</td><td>Test the failing address separately</td></tr></tbody></table></div>\n<ol><li>From a client outside the Coolify server, compare the hostname’s A and AAAA records with the server’s addresses. An old AAAA record can send IPv6 users to another host, even when IPv4 reaches the intended server.</li><li>Test both public HTTPS paths from the external client, not only from the Coolify host.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">curl -4 -vk https://app.example.com/\ncurl -6 -vk https://app.example.com/</code></pre></div>\n<p>A certificate and HTTP response prove that an HTTPS endpoint answered. They do not prove that the configured application container answered.</p>\n<ol start=\"3\"><li>In Coolify, compare the configured internal port with the port used by the process. A published host port and the internal application port are not necessarily the same.</li><li>If the image includes the required tool, inspect the listener inside the container.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker exec &lt;container-name-or-id&gt; sh -c &#x27;ss -lntp || netstat -lntp&#x27;</code></pre></div>\n<p>The process should use the configured application port and an address reachable from the container network. Listening only on 127.0.0.1 can make the process appear alive while blocking proxy access.</p>\n<ol start=\"5\"><li>If the container is healthy but the route still fails, check the exact domain spelling, selected server, and generated proxy route in Coolify. In a multi-server setup, traffic can reach a node without the deployment. Use the proxy log to see whether the hostname matched a route and whether a backend was available.</li></ol>\n<h2 id=\"apply-the-smallest-reversible-repair\">Apply the smallest reversible repair</h2>\n<p>Match the repair to the evidence. After each repair, verify the result before trying another one. This limits the risk of turning a narrow routing problem into a wider outage.</p>\n<h3 id=\"wrong-internal-port-or-bind-address\">Wrong internal port or bind address</h3>\n<p>If the process uses another port, correct the application’s internal port in Coolify or configure the application to use the port already set there. If it binds only to 127.0.0.1, configure it to listen on the container network interface, commonly 0.0.0.0, using the framework’s supported setting. Record the old value and relevant logs before redeploying.</p>\n<p>If the route works after this correction, keep the change and continue to verification. If it does not, return to the container health and proxy logs. Do not change several settings at once.</p>\n<h3 id=\"failed-health-check\">Failed health check</h3>\n<p>Read the health-check command, path, port, and response. They must match the application’s real endpoint and expected response. A minimal image may not include curl or wget, so a check that needs either tool can fail even when the application responds. Correct the image or health-check command when possible.</p>\n<p>Temporarily disabling a health check can confirm the diagnosis, but it can also route traffic to a broken process. Use it only as a test, record the original setting, and restore a meaningful check afterward.</p>\n<p>If disabling the check makes the route work, fix the check or its required tool. Redeploy if the image or deployment configuration changed. Confirm that the container becomes healthy before calling the repair complete. If the route still fails, re-enable the check and investigate the container, port, and proxy layers.</p>\n<h3 id=\"stopped-or-crash-looping-container\">Stopped or crash-looping container</h3>\n<p>Read the deployment and container logs before starting or redeploying anything. A missing environment variable, failed migration, invalid command, or application exception belongs in the deployment configuration or application release.</p>\n<p>If the logs show a transient host problem and resource checks show enough disk and memory, a controlled redeploy can be reasonable. Keep the previous image or release available for rollback. If the same failure returns, stop retrying and fix the reported application or host cause instead of creating more failed deployments.</p>\n<h3 id=\"stale-proxy-configuration-or-docker-communication\">Stale proxy configuration or Docker communication</h3>\n<p>If the container is healthy on the expected port and the domain is correct, inspect the proxy logs and generated route. A configuration refresh or application redeploy may regenerate the route. Restart only the affected proxy component when logs show stale state or a proxy-to-Docker communication problem.</p>\n<p>Do not restart every Docker and Coolify service blindly. This can turn a routing problem into a broader outage and discard useful timing evidence.</p>\n<p>If the proxy log contains an error such as client version ... is too old, check the current Coolify documentation for the installed version before changing proxy settings. Proxy configuration values are version-specific and should not be copied as universal settings.</p>\n<h3 id=\"resource-exhaustion-or-an-unavailable-host\">Resource exhaustion or an unavailable host</h3>\n<p>If disk is full, memory is exhausted, Docker cannot create the container, or the server is unavailable, stop redeploying. Preserve the logs and identify safe cleanup targets through the normal server-maintenance process.</p>\n<p>Removing images, volumes, or application data can cause data loss. Confirm what each item contains before deleting anything.</p>\n<p>After capacity or host availability is restored, start or redeploy only the affected application and watch the deployment log. If the host remains unavailable, changing the application’s port or proxy route will not solve the 503.</p>\n<h2 id=\"verify-recovery-from-inside-and-outside\">Verify recovery from inside and outside</h2>\n<p>A green deployment indicator is not enough. Recovery requires three checks: the container stays healthy, the application answers on its internal network, and the public hostname reaches the intended backend.</p>\n<ol><li>Check the container state and fresh logs. It should remain running, report the expected health state, and avoid repeated restarts.</li><li>Test the application from inside the container or its Docker network. Use the configured internal port and a health path the application supports. The exact command depends on the image and available tools. Do not replace this with a host-local test.</li><li>From an external client, test both address families over HTTPS.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">curl -4 -i https://app.example.com/health\ncurl -6 -i https://app.example.com/health\ncurl -4 -i https://app.example.com/\ncurl -6 -i https://app.example.com/</code></pre></div>\n<p>Use the application’s real health path. The result should contain the expected application response, not only a certificate exchange or generic proxy page. If there is no health endpoint, test a normal route and compare it with the intended application response.</p>\n<ol start=\"4\"><li>If DNS publishes both A and AAAA records, confirm that IPv4 and IPv6 reach the intended server and return the same expected application response. If one family still returns 503, compare its destination, firewall path, and proxy logs with the working family.</li><li>While making one request, watch the new proxy log entry. It should match the intended hostname and reach an available backend. Review deployment and container logs for errors that appeared after the repair.</li></ol>\n<p>If the 503 returns, roll back the last configuration or deployment change instead of stacking more changes. Preserve the deployment log, container inspection, container logs, proxy logs, DNS results, and resource output for the next investigation.</p>\n<figure class=\"article-inline-figure\"><img src=\"https://tse1.mm.bing.net/th?q=Coolify%20deployment%20HTTPS%20domain&amp;w=624&amp;h=352&amp;c=7\" alt=\"A Coolify deployment page shows an HTTPS domain configured for an application.\" width=\"624\" height=\"352\" loading=\"lazy\" referrerpolicy=\"no-referrer\"><figcaption>A Coolify deployment page shows an HTTPS domain configured for an application.</figcaption></figure>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Start with evidence, then repair only the failed layer. The 503 is fixed when the container stays healthy, uses the configured internal port, the proxy selects the intended server, and both public IP paths return the expected application response.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"can-i-fix-this-coolify-503-by-restarting-the-proxy\">Can I fix this Coolify 503 by restarting the proxy?</h3>\n<p>Only restart the proxy when its logs point to stale routing or a Docker API communication problem. A restart will not fix a stopped container, failed health check, wrong internal port, full disk, or broken application configuration. Save the logs first, restart only the affected component, and test the public route immediately afterward.</p>\n<h3 id=\"why-is-my-container-running-but-coolify-still-shows-no-available-server\">Why is my container running but Coolify still shows no available server?</h3>\n<p>A running container may still be unusable. Its process may use the wrong port, bind only to <code>127.0.0.1</code>, fail the health check, or belong to another domain or server. Compare the configured port, health state, listener, domain, selected server, and proxy logs before redeploying.</p>\n<h3 id=\"should-i-disable-the-health-check-to-remove-the-503\">Should I disable the health check to remove the 503?</h3>\n<p>Use that only as a temporary diagnostic. If disabling it makes the route work, correct the health-check path, port, expected response, or missing tool, then restore a meaningful check. Leaving it disabled can send traffic to an application that runs but cannot serve requests.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://coolify.io/docs/troubleshoot/applications/no-available-server\" target=\"_blank\" rel=\"noopener noreferrer\">No Available Server Error | Coolify Docs</a> (coolify.io)</li><li><a href=\"https://selfhostguide.dev/fix/traefik-no-available-server-503\" target=\"_blank\" rel=\"noopener noreferrer\">Fix Traefik &quot;No Available Server&quot; 503 on Coolify | Self Host Guide</a> (selfhostguide.dev)</li><li><a href=\"https://github.com/coollabsio/documentation-coolify/tree/next/docs/troubleshoot/applications/no-available-server.md\" target=\"_blank\" rel=\"noopener noreferrer\">coolify-docs/docs/troubleshoot/applications/no-available-server.md at next · coollabsio/coolify-docs · GitHub</a> (github.com)</li></ul>"
  },
  {
    "id": "art-14",
    "slug": "n8n-javascript-heap-out-of-memory-docker",
    "title": "n8n JavaScript Heap Out of Memory Docker: Diagnose & Fix",
    "subtitle": "Diagnose n8n JavaScript heap out of memory in Docker, set NODE_OPTIONS safely, verify the limit, and separate heap errors clearly from Docker OOMKilled.",
    "excerpt": "In an n8n Docker container, “JavaScript heap out of memory” means Node.js hit its V8 heap limit while running a workflow. Confirm that first. Then set `NODE_OPTIONS=--max-old-space-size=...` in the Docker deployment configuration, recreate the container, and retest while watching container and host memory. If the workflow or its concurrency is too large, reduce that load instead of treating a larger heap as the complete fix.",
    "description": "Diagnose n8n JavaScript heap out of memory in Docker, set NODE_OPTIONS safely, verify the limit, and separate heap errors clearly from Docker OOMKilled.",
    "keyword": "n8n javascript heap out of memory docker",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Automation & Infrastructure Desk",
      "bio": "Engineering guides focused on reliable self-hosted workflows, reverse proxies, and production diagnostics."
    },
    "date": "2026-11-28",
    "displayDate": "Nov 28, 2026",
    "readingTime": "8 min read",
    "wordCount": 1832,
    "image": "https://tse1.mm.bing.net/th?q=Docker%20Node.js%20server%20memory%20monitor&w=948&h=548&c=7",
    "imageAlt": "Docker and Node.js memory allocation monitor for n8n containers",
    "tags": [],
    "toc": [
      {
        "id": "identify-which-memory-limit-failed",
        "title": "Identify which memory limit failed",
        "level": 2
      },
      {
        "id": "before-changing-the-heap-setting",
        "title": "Before changing the heap setting",
        "level": 2
      },
      {
        "id": "raise-node-js-heap-in-docker",
        "title": "Raise Node.js heap in Docker",
        "level": 2
      },
      {
        "id": "reduce-workflow-memory-before-raising-the-limit-again",
        "title": "Reduce workflow memory before raising the limit again",
        "level": 2
      },
      {
        "id": "account-for-queue-mode-workers-task-runners-and-concurrency",
        "title": "Account for queue mode, workers, task runners, and concurrency",
        "level": 2
      },
      {
        "id": "validate-the-fix-safely",
        "title": "Validate the fix safely",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "do-i-need-to-recreate-the-n8n-container-after-changing-node-options",
        "title": "Do I need to recreate the n8n container after changing `NODE_OPTIONS`?",
        "level": 3
      },
      {
        "id": "what-is-the-difference-between-javascript-heap-out-of-memory-and-oomkilled",
        "title": "What is the difference between JavaScript heap out of memory and `OOMKilled`?",
        "level": 3
      },
      {
        "id": "should-i-raise-the-heap-or-lower-n8n-concurrency",
        "title": "Should I raise the heap or lower n8n concurrency?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Do I need to recreate the n8n container after changing `NODE_OPTIONS`?",
        "answer": "Normally, yes. Update the deployment configuration, recreate the container, and verify the result with docker exec n8n printenv NODE_OPTIONS. Changing a variable in your current shell does not modify an existing container."
      },
      {
        "question": "What is the difference between JavaScript heap out of memory and `OOMKilled`?",
        "answer": "A JavaScript heap error means Node.js could not allocate more managed V8 heap space. OOMKilled means Docker reports that the container was killed because of an out-of-memory condition. The first often leaves a fatal JavaScript message. The second can appear as an abrupt stop, so check logs, Docker state, container statistics, and host memory together."
      },
      {
        "question": "Should I raise the heap or lower n8n concurrency?",
        "answer": "Lower concurrency when executions overlap or the container and host are near their limits. Raise the heap only when the evidence points to V8 reaching its limit and safe headroom exists. Queue mode, workers, task runners, and concurrency multiply simultaneous memory use, so a larger heap can worsen an unstable deployment."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">In an n8n Docker container, “JavaScript heap out of memory” means Node.js hit its V8 heap limit while running a workflow. Confirm that first. Then set <code>NODE_OPTIONS=--max-old-space-size=...</code> in the Docker deployment configuration, recreate the container, and retest while watching container and host memory. If the workflow or its concurrency is too large, reduce that load instead of treating a larger heap as the complete fix.</p>\n<h2 id=\"identify-which-memory-limit-failed\">Identify which memory limit failed</h2>\n<p>First, identify whether Node.js, Docker, or the host ran out of memory. A fatal JavaScript heap message suggests V8 heap exhaustion. OOMKilled suggests Docker or the kernel killed the container. A lost connection or HTTP 503 alone does not identify the cause.</p>\n<p>Save the logs and execution details before changing settings. Check recent container output and Docker’s recorded state.</p>\n<ol><li>Read the recent n8n logs.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker logs --tail 100 n8n</code></pre></div>\n<p>A message containing JavaScript heap out of memory or Reached heap limit supports a V8 heap diagnosis. The exact wording can vary by Node.js version and failure path.</p>\n<ol start=\"2\"><li>Check whether Docker recorded an out-of-memory kill.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker inspect n8n --format=&#x27;{{.State.OOMKilled}} {{.State.ExitCode}}&#x27;</code></pre></div>\n<p>true for OOMKilled means Docker reports that the container was killed because of an out-of-memory condition. An exit code alone does not prove the cause.</p>\n<ol start=\"3\"><li>Watch memory while reproducing the problem.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker stats n8n</code></pre></div>\n<p>A climb toward the container limit supports a container-budget or workload-capacity problem. A fatal V8 message while Docker still shows room can mean Node.js hit its heap limit first. Both conditions can occur in one deployment.</p>\n<ol start=\"4\"><li>Check the host as well. Look for low available RAM, swapping, and kernel OOM messages. The host can be under pressure even when n8n is below its container limit. If the host begins swapping heavily, unrelated services are killed, or the container repeatedly restarts, stop the workload. Save the evidence before changing more settings.</li></ol>\n<div class=\"table-wrap\"><table><thead><tr><th>Signal</th><th>More likely explanation</th><th>Next check</th></tr></thead><tbody><tr><td>Fatal JavaScript heap message</td><td>Node.js V8 heap limit</td><td>Verify NODE_OPTIONS and inspect the workflow peak</td></tr><tr><td>OOMKilled is true</td><td>Container or host memory kill</td><td>Check the Docker limit, docker stats, and host pressure</td></tr><tr><td>Memory reaches the container limit</td><td>Container budget is too small for the peak</td><td>Reduce workload or concurrency before raising limits</td></tr><tr><td>Host swaps or other services fail</td><td>Insufficient host RAM or competing services</td><td>Stop the test and review the total host budget</td></tr></tbody></table></div>\n<h2 id=\"before-changing-the-heap-setting\">Before changing the heap setting</h2>\n<p>Use the deployment configuration that creates the n8n container. Changing an environment variable in your current shell or in a running process does not change an existing container. First, check the current setting, memory limit, and rollback path.</p>\n<ol><li>Inspect the environment received by the existing container.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker inspect n8n --format=&#x27;{{range .Config.Env}}{{println .}}{{end}}&#x27; | grep &#x27;^NODE_OPTIONS=&#x27;</code></pre></div>\n<p>If nothing prints, the running container did not receive NODE_OPTIONS. If an older value prints, the deployment file has not been applied.</p>\n<ol start=\"2\"><li>Record the current container statistics and configured memory limit.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker inspect n8n --format=&#x27;{{.HostConfig.Memory}}&#x27;\ndocker stats --no-stream n8n</code></pre></div>\n<p>A zero value for the configured memory field can mean Docker has no explicit container memory limit. It does not mean the host has unlimited usable RAM.</p>\n<ol start=\"3\"><li>Preserve a rollback path. Keep the previous Compose file or deployment definition. Do not remove containers or volumes as a first response. They may contain configuration or execution data. Adjust execution-data retention only with reference to your recovery requirements and the current n8n documentation. Do not delete execution data blindly.</li></ol>\n<h2 id=\"raise-node-js-heap-in-docker\">Raise Node.js heap in Docker</h2>\n<p>Raise the heap only when the checks point to V8 exhaustion and the container and host have headroom. --max-old-space-size uses megabytes. A value of 2048 asks Node.js to allow about 2 GB for its V8 old-generation heap. It does not reserve that amount. It also excludes memory used by n8n, Node.js, libraries, buffers, the operating system, and other processes.</p>\n<p>Do not copy 2048 blindly. The heap value must fit within the container’s available memory. Leave room for non-heap memory and services such as PostgreSQL, Redis, workers, and the reverse proxy. If the host is already short of RAM, a larger heap can cause an OOM kill, heavy swapping, or a wider outage.</p>\n<ol><li>For Docker Compose, place the setting under the n8n service’s environment section.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">compose.yaml</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-yaml\">services:\n  n8n:\n    image: n8nio/n8n:latest\n    environment:\n      - NODE_OPTIONS=--max-old-space-size=2048</code></pre></div>\n<p>The image tag and Compose resource-limit syntax must match your deployment. Check the current Docker Compose and n8n documentation if another configuration layer supplies environment variables or memory limits.</p>\n<ol start=\"2\"><li>For a standalone container, pass the same variable when creating the container.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker run --name n8n -e NODE_OPTIONS=--max-old-space-size=2048 n8nio/n8n:latest</code></pre></div>\n<ol start=\"3\"><li>Recreate the container after changing the environment configuration.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker compose up -d --force-recreate n8n</code></pre></div>\n<p>Use the project directory and service name from your deployment. Recreating reliably applies changed container environment settings. Changing the variable only in your shell does not alter an existing container. Do not remove volumes during this step.</p>\n<ol start=\"4\"><li>Verify the setting in the running container.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker exec n8n printenv NODE_OPTIONS\ndocker exec n8n node -p &quot;process.execArgv&quot;\ndocker exec n8n node -e &quot;console.log(process.env.NODE_OPTIONS); console.log(process.memoryUsage())&quot;</code></pre></div>\n<p>The first command should print the configured value. process.execArgv can omit options supplied through NODE_OPTIONS in some Node.js versions. The environment value is therefore the clearest check that the container received the setting. The memory command shows current process information, not the workload peak.</p>\n<ol start=\"5\"><li>If the expected value is missing, do not treat the change as applied. Inspect the rendered Compose configuration or platform deployment settings. Correct the source configuration, recreate the container again, and repeat the checks.</li></ol>\n<h2 id=\"reduce-workflow-memory-before-raising-the-limit-again\">Reduce workflow memory before raising the limit again</h2>\n<p>A larger heap does not make a large in-memory workload cheap. Review the failed execution and find the node where item counts, JSON size, or binary content first expands.</p>\n<p>Common memory-heavy patterns include:</p>\n<ul><li>Fetching a whole dataset instead of using pagination, filters, or a smaller response.</li><li>A Code node copying items, repeatedly joining arrays, or building a second large array while the first remains live.</li><li>Keeping every result in memory instead of processing smaller batches and releasing references.</li><li>Converting files to base64 or carrying binary data through nodes that do not need it.</li><li>Retaining large inputs and outputs in execution history longer than operational needs require.</li><li>Starting another scheduled execution before the previous one finishes.</li></ul>\n<p>Reduce the peak before increasing the limit again. Paginate upstream calls, filter fields, split batches, avoid unnecessary Code-node copies, and stream or externalize large files where the integration supports it. Processing one customer, file, or page at a time is generally easier to budget than one large in-memory collection.</p>\n<p>Lower concurrency while testing. One execution may fit, yet several overlapping executions may fail. If the same workflow shape repeatedly creates the spike, profile or rewrite the Code node, reduce the payload, or redesign the workflow. Do not use a larger heap only to delay the failure.</p>\n<h2 id=\"account-for-queue-mode-workers-task-runners-and-concurrency\">Account for queue mode, workers, task runners, and concurrency</h2>\n<p>Queue mode does not remove memory costs. It changes where some work runs. The main n8n process, each worker, task runners, Redis, PostgreSQL, and Docker overhead all need memory. More workers or higher worker concurrency can multiply simultaneous workflow peaks.</p>\n<p>Task runners can also change where Code-node work occurs. Check the current n8n documentation for your n8n version and deployment mode before assuming memory belongs only to the main container.</p>\n<p>Build the budget around intended peak use, not idle usage. Include the main process, every worker, task-runner processes, queue and database services, other containers, and the operating system. If the container or host becomes unstable when workers or concurrency increase, lower those settings first. Add host memory only after measuring the total deployment requirement and confirming that the workload itself is not unnecessarily large.</p>\n<h2 id=\"validate-the-fix-safely\">Validate the fix safely</h2>\n<p>Validate the change as a controlled test. Use a representative path and payload shape, but reduce item count or concurrency first if the test could affect production data. Keep the old deployment definition so you can revert.</p>\n<ol><li>Run the smallest representative workload. Use the node path that triggered the error and an approximate payload shape. Avoid a destructive production run unless you have a recovery path.</li><li>Follow the n8n logs during the run.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker logs -f n8n</code></pre></div>\n<p>A useful result is a completed execution without a new fatal heap message or repeated restart. A clean log does not prove that the host has enough capacity.</p>\n<ol start=\"3\"><li>Watch the container during the peak.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker stats n8n</code></pre></div>\n<p>Record the memory trend instead of relying on an idle snapshot. Check host RAM and swap, plus PostgreSQL, Redis, workers, and other containers. Stop the test if the container reaches its limit, the host starts swapping heavily, or unrelated services become unstable.</p>\n<ol start=\"4\"><li>Inspect execution data. Identify where item counts, JSON size, or binary content expands. Confirm that execution-history retention still matches operational and recovery needs. A successful run is not a complete fix if it leaves an unsafe amount of data behind.</li><li>Test the intended overlap. Run the workflow at its real schedule and concurrency. Include queue mode, worker count, task-runner settings, and per-worker concurrency. These settings belong in the same memory calculation.</li><li>Verify the deployment configuration after a normal redeploy. Confirm that NODE_OPTIONS, concurrency settings, worker settings, and workflow changes still exist after the deployment process creates the container again.</li></ol>\n<p>If the heap message disappears but Docker reports OOMKilled, the host swaps, or unrelated services become unstable, the heap change did not solve the problem. Revert it, save the logs and statistics, and address the workflow peak, container budget, or host capacity instead.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Start with the evidence. Distinguish a V8 heap failure from a container or host memory kill. Then apply <code>NODE_OPTIONS</code> through the Docker deployment configuration, recreate and verify the container, and retest the real workload. If the workload remains too large or too concurrent, reduce it before raising the limit again.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"do-i-need-to-recreate-the-n8n-container-after-changing-node-options\">Do I need to recreate the n8n container after changing <code>NODE_OPTIONS</code>?</h3>\n<p>Normally, yes. Update the deployment configuration, recreate the container, and verify the result with <code>docker exec n8n printenv NODE_OPTIONS</code>. Changing a variable in your current shell does not modify an existing container.</p>\n<h3 id=\"what-is-the-difference-between-javascript-heap-out-of-memory-and-oomkilled\">What is the difference between JavaScript heap out of memory and <code>OOMKilled</code>?</h3>\n<p>A JavaScript heap error means Node.js could not allocate more managed V8 heap space. <code>OOMKilled</code> means Docker reports that the container was killed because of an out-of-memory condition. The first often leaves a fatal JavaScript message. The second can appear as an abrupt stop, so check logs, Docker state, container statistics, and host memory together.</p>\n<h3 id=\"should-i-raise-the-heap-or-lower-n8n-concurrency\">Should I raise the heap or lower n8n concurrency?</h3>\n<p>Lower concurrency when executions overlap or the container and host are near their limits. Raise the heap only when the evidence points to V8 reaching its limit and safe headroom exists. Queue mode, workers, task runners, and concurrency multiply simultaneous memory use, so a larger heap can worsen an unstable deployment.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://accuweb.cloud/resource/cs/n8n-workflow-out-of-memory\" target=\"_blank\" rel=\"noopener noreferrer\">n8n Workflow Running Out of Memory? Find and Fix the Cause</a> (accuweb.cloud)</li></ul>"
  },
  {
    "id": "art-15",
    "slug": "n8n-webhook-404-not-registered-fix",
    "title": "n8n webhook 404 not registered fix: find the right URL",
    "subtitle": "Fix an n8n webhook 404 not registered error by checking the test or production URL, method, workflow status, and deployment before changing infrastructure.",
    "excerpt": "An n8n “webhook not registered” 404 means n8n received the request, but no registered webhook matched its URL and HTTP method. Compare the Webhook node’s test or production URL, method, and path. Then confirm that the workflow is listening or published before changing proxy or container settings.",
    "description": "Fix an n8n webhook 404 not registered error by checking the test or production URL, method, workflow status, and deployment before changing infrastructure.",
    "keyword": "n8n webhook 404 not registered fix",
    "category": "web-development",
    "categoryLabel": "Web Development",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Cloud & Routing Desk",
      "bio": "Troubleshooting guides for reverse proxies, TLS routing, and self-hosted PaaS deployments."
    },
    "date": "2026-11-27",
    "displayDate": "Nov 27, 2026",
    "readingTime": "7 min read",
    "wordCount": 1517,
    "image": "https://tse1.mm.bing.net/th?q=n8n%20webhook%20node%20in%20workflow%20editor&w=948&h=548&c=7",
    "imageAlt": "n8n webhook node configuration inside the workflow editor",
    "tags": [
      "Webhooks"
    ],
    "toc": [
      {
        "id": "what-the-404-means",
        "title": "What the 404 means",
        "level": 2
      },
      {
        "id": "before-you-change-anything-test-or-production",
        "title": "Before you change anything: test or production?",
        "level": 2
      },
      {
        "id": "match-the-method-path-query-and-slash",
        "title": "Match the method, path, query, and slash",
        "level": 2
      },
      {
        "id": "check-the-proxy-tunnel-container-and-instance",
        "title": "Check the proxy, tunnel, container, and instance",
        "level": 2
      },
      {
        "id": "refresh-registration-without-rebuilding-the-workflow",
        "title": "Refresh registration without rebuilding the workflow",
        "level": 2
      },
      {
        "id": "verify-the-fix-and-know-when-to-escalate",
        "title": "Verify the fix and know when to escalate",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "why-does-the-test-webhook-work-while-the-production-url-returns-404",
        "title": "Why does the test webhook work while the production URL returns 404?",
        "level": 3
      },
      {
        "id": "can-a-trailing-slash-or-redirect-cause-this-404",
        "title": "Can a trailing slash or redirect cause this 404?",
        "level": 3
      },
      {
        "id": "how-can-i-test-the-webhook-without-exposing-credentials",
        "title": "How can I test the webhook without exposing credentials?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Why does the test webhook work while the production URL returns 404?",
        "answer": "The two URLs use different paths and registration conditions. /webhook-test/ needs an active test listener, while /webhook/ needs a published or active workflow. Compare the copied URLs. For a manual test, start the listener immediately before the request; for production, publish or activate the workflow before calling the URL."
      },
      {
        "question": "Can a trailing slash or redirect cause this 404?",
        "answer": "Yes. A trailing slash can change the route that reaches n8n, and a redirect can also change the request method. Compare the URL character by character. Inspect response headers and configure the proxy to forward the webhook path without unexpected rewriting."
      },
      {
        "question": "How can I test the webhook without exposing credentials?",
        "answer": "Use fictional data and omit authorization headers, cookies, tokens, and webhook secrets. Run the request with curl -i or an equivalent client. Redact logs and responses before sharing them. Confirm the matching execution in n8n instead of relying only on a successful proxy response."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">An n8n “webhook not registered” 404 means n8n received the request, but no registered webhook matched its URL and HTTP method. Compare the Webhook node’s test or production URL, method, and path. Then confirm that the workflow is listening or published before changing proxy or container settings.</p>\n<h2 id=\"what-the-404-means\">What the 404 means</h2>\n<p>A registration 404 usually appears before the workflow runs. n8n first selects the URL family: /webhook-test/ or /webhook/. It then matches the request’s HTTP method and path.</p>\n<p>This differs from an application-level 404. If the Webhook node creates an execution and a later node or downstream API returns “not found,” the route reached your workflow. Debug that later node instead.</p>\n<p>Start with a read-only comparison. Record:</p>\n<ul><li>The complete public URL, host, and path</li><li>The HTTP method and response body</li><li>Whether the URL contains /webhook/ or /webhook-test/</li><li>Any redirect shown by the client</li><li>Which n8n instance answered the request</li></ul>\n<p>Do not delete or recreate the workflow while these values are unknown.</p>\n<h2 id=\"before-you-change-anything-test-or-production\">Before you change anything: test or production?</h2>\n<p>A test webhook exists only while the editor is waiting for a test event. A production webhook exists for the published workflow; older n8n interfaces may call that state <strong>Active</strong>. These URL families are not interchangeable.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Request target</th><th>Registration condition</th><th>Correct action</th></tr></thead><tbody><tr><td>/webhook-test/...</td><td>A test listener is running</td><td>Click <strong>Listen for test event</strong>, then send the request immediately</td></tr><tr><td>/webhook/...</td><td>The workflow is published or active</td><td>Publish or activate the workflow, then call this URL</td></tr></tbody></table></div>\n<p>If an external service receives the test URL and sends the request later, the listener may have stopped waiting. For a manual request, start the listener immediately before sending it. Otherwise, give the service the production URL.</p>\n<p>Open the workflow and check the current state label in your installed n8n version. Save it, then publish or activate it as appropriate. Production calls generally appear in <strong>Executions</strong>, not as a live test on the editor canvas.</p>\n<p>Also check the hostname. A local container, staging domain, n8n Cloud workspace, or second self-hosted instance can have different registrations. If the URL points to the wrong instance, changing the workflow on the intended instance will not fix the request.</p>\n<figure class=\"article-inline-figure\"><img src=\"https://tse1.mm.bing.net/th?q=n8n%20webhook%20production%20URL%20settings&amp;w=624&amp;h=352&amp;c=7\" alt=\"The n8n Webhook node settings show the production URL for an active workflow.\" width=\"624\" height=\"352\" loading=\"lazy\" referrerpolicy=\"no-referrer\"><figcaption>The n8n Webhook node settings show the production URL for an active workflow.</figcaption></figure>\n<h2 id=\"match-the-method-path-query-and-slash\">Match the method, path, query, and slash</h2>\n<p>The request must match the Webhook node’s method, path, URL family, slash, and required query details. Compare those values before changing the node. A browser address bar sends GET, so it cannot test a POST webhook.</p>\n<ol><li>Read the node’s <strong>HTTP Method</strong> and use that method.</li><li>Copy the node’s <strong>Path</strong>. Compare spelling, capitalization where relevant, hyphens, underscores, and path parameters.</li><li>Confirm that /webhook/ or /webhook-test/ matches the URL family selected earlier.</li><li>Compare the trailing slash exactly. Inspect response headers because a proxy redirect can alter the route or request method.</li><li>Confirm that required query details remain after the path. Check that a proxy did not remove or rewrite them.</li></ol>\n<p>Use fictional data. Leave out authorization headers, cookies, tokens, and webhook secrets. This checks the route without exposing credentials:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux or macOS shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">curl -i -X POST &#x27;https://example.invalid/webhook/order-created?check=1&#x27; -H &#x27;Content-Type: application/json&#x27; --data &#x27;{&quot;probe&quot;:&quot;n8n-webhook-check&quot;}&#x27;</code></pre></div>\n<p>Replace the example host and path with the URL copied from the Webhook node. Useful evidence includes the registration 404 no longer appearing and a new n8n execution. The exact success status and response body depend on the node’s response settings and installed n8n version.</p>\n<p>If this controlled request still fails, test the internal n8n address separately from the machine or container network where n8n runs. Keep the original public request details. Then compare the public and internal routes without changing both sides at once.</p>\n<figure class=\"article-inline-figure\"><img src=\"https://tse1.mm.bing.net/th?q=n8n%20webhook%20method%20path%20settings&amp;w=624&amp;h=352&amp;c=7\" alt=\"An n8n Webhook node configuration displays its HTTP method and path.\" width=\"624\" height=\"352\" loading=\"lazy\" referrerpolicy=\"no-referrer\"><figcaption>An n8n Webhook node configuration displays its HTTP method and path.</figcaption></figure>\n<h2 id=\"check-the-proxy-tunnel-container-and-instance\">Check the proxy, tunnel, container, and instance</h2>\n<p>When the node and request match, inspect the deployment path. A reverse proxy can serve the n8n interface correctly while sending webhook requests to the wrong route or instance.</p>\n<p>For Nginx, Traefik, Cloudflare Tunnel, or another proxy, check that /webhook/ and /webhook-test/ reach n8n without path stripping or rewriting. Check the forwarded host and protocol values too. For Docker, verify the published port and container network. Identify which service receives the public request. For a tunnel, confirm that it targets the intended n8n instance.</p>\n<p>Environment-variable names and deployment requirements can differ between n8n versions and setups. Before changing WEBHOOK_URL, N8N_WEBHOOK_URL, or related settings, compare the current values with the official n8n documentation for the installed version. Record the existing configuration first. Restart only when the documented change requires it and the interruption is acceptable.</p>\n<p>With multiple n8n processes behind a proxy or load balancer, compare the proxy access log and n8n process log. Also compare the request host, route, and instance identifier where available. A request can reach an instance with different workflow state, which can look like a URL problem.</p>\n<h2 id=\"refresh-registration-without-rebuilding-the-workflow\">Refresh registration without rebuilding the workflow</h2>\n<p>Refresh the workflow state instead of rebuilding it. A changed webhook path or method makes old callers stale. Duplicate paths can also make ownership unclear, so search the workflows for the same path and method first.</p>\n<ol><li>Save the current Webhook node path, method, workflow state, public URL, proxy route, and deployment configuration. This lets you roll back.</li><li>If the node path or method changed, update the caller to the current value or restore the previous node value. Do not change both without recording the original configuration.</li><li>Re-save the workflow, then publish or activate it with the controls shown by your installed n8n version. For a test request, start the test listener immediately before sending it.</li><li>If n8n restarted, wait for startup to finish before testing. Registrations may not be ready during startup.</li><li>Send one controlled request and check for a new execution.</li></ol>\n<p>If you used a CLI publishing command, follow the command and restart instruction shown by the installed version’s CLI help or current n8n documentation. Do not copy a version-specific command from an older article. A restart can interrupt other workflows, so record the current state and use an appropriate maintenance window.</p>\n<p>Do not delete webhook nodes, clear the database, or rebuild the workflow for a registration mismatch. If the route still fails after the state refresh, return to the public-versus-internal route comparison. Avoid making several infrastructure changes at once.</p>\n<h2 id=\"verify-the-fix-and-know-when-to-escalate\">Verify the fix and know when to escalate</h2>\n<p>Confirm the fix with one controlled request and a matching n8n execution. Use fictional or non-sensitive data through curl, Postman, or an equivalent client. Keep the method and URL copied from the Webhook node.</p>\n<ol><li>Record the status, response body, and any redirect. Confirm that the original registration 404 is gone and that a redirect did not change the request method.</li><li>Open n8n’s <strong>Executions</strong> view and find the matching run. Production calls may appear there rather than on the editor canvas.</li><li>Confirm that the Webhook node received the expected method, path, query values, and body.</li><li>Compare only the matching timestamp, host, route, and instance in proxy and n8n logs. Redact authorization headers, cookies, webhook secrets, tokens, and personal data before sharing logs.</li></ol>\n<p>If an execution exists but a later node returns 404, webhook registration works. The later response is an application-level error. Stop changing webhook or proxy settings and troubleshoot that node separately.</p>\n<p>Escalate only after the copied URL and method match, the workflow is published or active, and the internal route works. Also require a reproducible public request that still reaches the wrong instance or returns the registration 404. Include the installed n8n version, deployment type, proxy or tunnel, redacted request details, relevant logs, and execution evidence.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>First identify whether the request uses the test or production URL. Then match its method and path, and refresh registration by listening, publishing, or activating the workflow. Investigate proxy, container, or multi-instance routing only afterward. The controlled request confirms the fix when it creates the expected execution.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"why-does-the-test-webhook-work-while-the-production-url-returns-404\">Why does the test webhook work while the production URL returns 404?</h3>\n<p>The two URLs use different paths and registration conditions. <code>/webhook-test/</code> needs an active test listener, while <code>/webhook/</code> needs a published or active workflow. Compare the copied URLs. For a manual test, start the listener immediately before the request; for production, publish or activate the workflow before calling the URL.</p>\n<h3 id=\"can-a-trailing-slash-or-redirect-cause-this-404\">Can a trailing slash or redirect cause this 404?</h3>\n<p>Yes. A trailing slash can change the route that reaches n8n, and a redirect can also change the request method. Compare the URL character by character. Inspect response headers and configure the proxy to forward the webhook path without unexpected rewriting.</p>\n<h3 id=\"how-can-i-test-the-webhook-without-exposing-credentials\">How can I test the webhook without exposing credentials?</h3>\n<p>Use fictional data and omit authorization headers, cookies, tokens, and webhook secrets. Run the request with <code>curl -i</code> or an equivalent client. Redact logs and responses before sharing them. Confirm the matching execution in n8n instead of relying only on a successful proxy response.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://workflowrunbooks.com/runbooks/n8n-webhook-not-registered\" target=\"_blank\" rel=\"noopener noreferrer\">n8n Webhook Not Registered (404): Six Causes and Fixes</a> (workflowrunbooks.com)</li><li><a href=\"https://www.purist.online/pages/blog/n8n-webhook-not-registered\" target=\"_blank\" rel=\"noopener noreferrer\">n8n &quot;The requested webhook is not registered&quot;: Fix | PURIST</a> (purist.online)</li><li><a href=\"https://www.rakibulinux.com/blogs/n8n-webhook-not-working-fix\" target=\"_blank\" rel=\"noopener noreferrer\">Fix n8n Webhook Not Registered (404) and Localhost URLs</a> (rakibulinux.com)</li><li><a href=\"https://operantsolo.com/n8n-webhook-404-not-registered\" target=\"_blank\" rel=\"noopener noreferrer\">n8n Webhook 404: Fix &quot;The requested webhook is not registered&quot;</a> (operantsolo.com)</li></ul>"
  },
  {
    "id": "art-16",
    "slug": "n8n-webhook-524-timeout-cloudflare",
    "title": "n8n webhook 524 timeout Cloudflare: Find and fix it",
    "subtitle": "Diagnose an n8n webhook timeout from Cloudflare to the reverse proxy, then choose a safe synchronous or asynchronous fix for the request flow and error 524.",
    "excerpt": "A Cloudflare 524 means Cloudflare reached the origin but received no HTTP response within its allowed wait. An n8n webhook may keep running after Cloudflare closes the connection. Trace the request through Cloudflare, the reverse proxy, n8n, and the workflow before changing any timeout.",
    "description": "Diagnose an n8n webhook timeout from Cloudflare to the reverse proxy, then choose a safe synchronous or asynchronous fix for the request flow and error 524.",
    "keyword": "n8n webhook 524 timeout cloudflare",
    "category": "web-development",
    "categoryLabel": "Web Development",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Cloud & Routing Desk",
      "bio": "Troubleshooting guides for reverse proxies, TLS routing, and self-hosted PaaS deployments."
    },
    "date": "2026-11-26",
    "displayDate": "Nov 26, 2026",
    "readingTime": "9 min read",
    "wordCount": 1844,
    "image": "https://tse1.mm.bing.net/th?q=n8n%20webhook%20workflow%20on%20monitor&w=948&h=548&c=7",
    "imageAlt": "n8n webhook timeout troubleshooting on monitor",
    "tags": [
      "Webhooks",
      "Cloudflare"
    ],
    "toc": [
      {
        "id": "what-you-observe",
        "title": "What you observe",
        "level": 2
      },
      {
        "id": "before-you-start",
        "title": "Before you start",
        "level": 2
      },
      {
        "id": "trace-the-request-before-changing-a-timeout",
        "title": "Trace the request before changing a timeout",
        "level": 2
      },
      {
        "id": "use-timestamps-and-logs-to-locate-the-stalled-layer",
        "title": "Use timestamps and logs to locate the stalled layer",
        "level": 2
      },
      {
        "id": "choose-the-response-mode-and-workflow-shape",
        "title": "Choose the response mode and workflow shape",
        "level": 2
      },
      {
        "id": "decide-whether-a-timeout-change-is-appropriate",
        "title": "Decide whether a timeout change is appropriate",
        "level": 2
      },
      {
        "id": "prevent-retries-from-creating-duplicate-work",
        "title": "Prevent retries from creating duplicate work",
        "level": 2
      },
      {
        "id": "verify-the-fix",
        "title": "Verify the fix",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "can-n8n-finish-a-webhook-after-the-caller-receives-cloudflare-524",
        "title": "Can n8n finish a webhook after the caller receives Cloudflare 524?",
        "level": 3
      },
      {
        "id": "should-i-increase-the-cloudflare-timeout-for-an-n8n-webhook",
        "title": "Should I increase the Cloudflare timeout for an n8n webhook?",
        "level": 3
      },
      {
        "id": "how-can-i-test-an-n8n-webhook-without-cloudflare",
        "title": "How can I test an n8n webhook without Cloudflare?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Can n8n finish a webhook after the caller receives Cloudflare 524?",
        "answer": "Yes. n8n can continue and finish if it accepted the request before Cloudflare closed the connection. Check the n8n execution record and downstream logs. A retry can then duplicate the work, so use durable state and idempotency controls."
      },
      {
        "question": "Should I increase the Cloudflare timeout for an n8n webhook?",
        "answer": "Only if the workflow is bounded, the caller can wait safely, and every layer supports the required deadline. A higher setting will not repair a stalled origin or slow downstream service. For long jobs, acknowledge durably and process them asynchronously."
      },
      {
        "question": "How can I test an n8n webhook without Cloudflare?",
        "answer": "Use a safe direct-origin or internal route provided by your deployment. Send the same harmless request there and compare its status and timing with the Cloudflare URL. Do not expose an origin publicly just to bypass the proxy. The test can change TLS, routing, authentication, and access controls."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">A Cloudflare 524 means Cloudflare reached the origin but received no HTTP response within its allowed wait. An n8n webhook may keep running after Cloudflare closes the connection. Trace the request through Cloudflare, the reverse proxy, n8n, and the workflow before changing any timeout.</p>\n<h2 id=\"what-you-observe\">What you observe</h2>\n<p>A Cloudflare 524 usually means the production webhook did not answer the caller in time. n8n may have accepted the request and may still be running the workflow. Check the execution record before deciding that n8n failed.</p>\n<p>A long-running n8n Cloud webhook has reportedly ended with a 524 or 504 after about 100 seconds. In that deployment, Cloudflare enforced the connection limit. Treat that duration as specific to the deployment, not as a universal Cloudflare or n8n limit. Check the current limits for your Cloudflare plan, n8n hosting arrangement, and reverse proxy in their official documentation.</p>\n<p>A 524 alone does not prove that n8n failed. Cloudflare may close the connection while n8n continues processing. The execution might finish later. The sender may then retry, which can create duplicate records, messages, payments, or notifications.</p>\n<h2 id=\"before-you-start\">Before you start</h2>\n<p>Start with a harmless test payload or workflow. Record the exact URL, method, request body, response mode, and a correlation or request identifier when the sender supports one. These details let you compare the request across Cloudflare, the proxy, n8n, and downstream services.</p>\n<p>Do not expose an n8n origin publicly just to bypass Cloudflare. A direct-origin test can change TLS, routing, authentication, rate limits, and access controls. Use an existing safe, authenticated origin or internal route when your deployment provides one. Confirm that it reaches the same intended n8n instance.</p>\n<p>Preserve relevant n8n execution data, reverse-proxy logs, server logs, downstream-service events, and Cloudflare request information before changing settings. If execution data is disabled, redacted, or expired, reproduce the issue with a harmless correlation ID. Use only the logging level allowed by your privacy and retention policies.</p>\n<h2 id=\"trace-the-request-before-changing-a-timeout\">Trace the request before changing a timeout</h2>\n<p>Start with the smallest reversible test. Compare the production URL through Cloudflare with a minimal webhook that responds immediately. If a safe route exists, compare the same request with a direct-origin route.</p>\n<ol><li>Send a harmless request to the production webhook through Cloudflare. Save the request timestamp.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">curl -i --max-time 30 -X POST &#x27;https://example.com/webhook/test&#x27; -H &#x27;Content-Type: application/json&#x27; --data &#x27;{&quot;probe&quot;:&quot;524-test&quot;}&#x27;</code></pre></div>\n<ol start=\"2\"><li>Check whether the minimal Webhook-node workflow responds promptly through the same Cloudflare URL. If it does, add the real nodes back gradually. If it does not, focus on DNS, routing, TLS, authentication, proxy rules, n8n availability, and the deployment before investigating business logic.</li><li>If your deployment provides a safe direct-origin or internal route, send the same method and payload there. Do not create a new public bypass for this test.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">curl -i --max-time 30 -X POST &#x27;https://origin.example.net/webhook/test&#x27; -H &#x27;Content-Type: application/json&#x27; --data &#x27;{&quot;probe&quot;:&quot;524-test&quot;}&#x27;</code></pre></div>\n<ol start=\"4\"><li>Compare the responses and timestamps. If the direct request responds but the Cloudflare request times out, inspect Cloudflare or the proxy path. If both requests hang, inspect n8n and the workflow. The comparison matters only when both requests reach the same intended n8n instance, path, container, ingress rule, authentication policy, and payload.</li></ol>\n<h2 id=\"use-timestamps-and-logs-to-locate-the-stalled-layer\">Use timestamps and logs to locate the stalled layer</h2>\n<p>Use one timeline to find the stalled layer. Compare the client request, Cloudflare information, proxy access log, n8n execution times, and downstream events. The last layer with matching evidence usually shows where to continue.</p>\n<ul><li><strong>Cloudflare analytics or request logs:</strong> Confirm that the request reached the zone. Compare its status, method, path, and timestamp. Check whether the issue is isolated or widespread. Available fields and retention depend on your Cloudflare plan. Verify them in the current Cloudflare documentation.</li><li><strong>Nginx, Traefik, or ingress logs:</strong> Look for an upstream connection, response time, status code, connection reset, or timeout. If the request is absent, it may have stopped before the proxy.</li><li><strong>n8n execution data:</strong> Find an execution that started at the same time. A started execution with later node activity shows that n8n received the request. If it succeeds after the caller sees 524, the client-facing connection likely timed out while the workflow continued.</li><li><strong>Workflow and downstream logs:</strong> Find the last completed node. Slow HTTP calls, database waits, large binary handling, polling loops, rate limits, and external services can delay the response. Confirm the cause with timestamps.</li></ul>\n<p>Use the results to choose the next layer:</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Evidence</th><th>Most likely area to inspect next</th></tr></thead><tbody><tr><td>No Cloudflare or proxy entry</td><td>DNS, TLS, routing, access, or an earlier network layer</td></tr><tr><td>Proxy entry with no upstream response</td><td>n8n, the proxy-to-n8n path, or an overloaded origin</td></tr><tr><td>n8n execution starts and continues after 524</td><td>Workflow duration and synchronous request design</td></tr><tr><td>Minimal webhook works but the real workflow does not</td><td>A workflow node or downstream service</td></tr></tbody></table></div>\n<p>These directions are not proof. Confirm each branch with the matching log or execution record.</p>\n<h2 id=\"choose-the-response-mode-and-workflow-shape\">Choose the response mode and workflow shape</h2>\n<p>Choose synchronous processing only when the caller needs an immediate result and the workflow fits every deadline. Use immediate acknowledgement with asynchronous processing for long API calls, polling, file operations, or human approval. This keeps the original connection short and moves longer work out of the request path.</p>\n<p>For a synchronous webhook:</p>\n<ol><li>Put validation and authentication near the start of the workflow.</li><li>Remove unnecessary API calls, polling, file processing, and human waits from the request path.</li><li>Set the Webhook node’s response behavior to match the workflow design. n8n versions and node options differ, so confirm the labels in your installed version.</li><li>Use immediate response mode only when the required response does not depend on later work. For a verification callback, return the supplied challenge after validating the request. A minimal n8n Cloud example did this but still timed out. That suggests the issue can occur before or around the webhook endpoint, rather than in later workflow nodes.</li><li>Test through the real Cloudflare URL and inspect the execution record. You want a prompt HTTP response and an execution that finishes within the caller’s timeout.</li></ol>\n<p>For long-running work, use an asynchronous pattern:</p>\n<ol><li>Validate and authenticate the request.</li><li>Create a durable job or idempotency record before acknowledging acceptance.</li><li>Return an acknowledgement with a job identifier. The status code and response body must match the caller’s contract.</li><li>Let a queue or worker perform API calls, polling, file operations, and notifications. Redis, PostgreSQL, or a queue supported by your deployment may provide job state. The n8n queue-mode and worker setup must match your current n8n version and hosting model.</li><li>Provide a status endpoint, callback, or later delivery mechanism when the caller needs the final result.</li></ol>\n<p>Persist the job before telling the caller it was accepted. If the process acknowledges the request and crashes before saving the job, the caller receives a false success. Keeping the original connection open is not a substitute for durable job state.</p>\n<figure class=\"article-inline-figure\"><img src=\"https://tse1.mm.bing.net/th?q=n8n%20webhook%20immediate%20response%20workflow&amp;w=624&amp;h=352&amp;c=7\" alt=\"An n8n webhook workflow displays an immediate response step on a monitor.\" width=\"624\" height=\"352\" loading=\"lazy\" referrerpolicy=\"no-referrer\"><figcaption>An n8n webhook workflow displays an immediate response step on a monitor.</figcaption></figure>\n<h2 id=\"decide-whether-a-timeout-change-is-appropriate\">Decide whether a timeout change is appropriate</h2>\n<p>Change a timeout only after you confirm that the workflow is bounded and the request reaches a healthy origin. The caller must also be able to wait safely. Every layer must support the chosen duration, or the change will not solve the problem.</p>\n<p>A self-hosted operator may control Nginx, Traefik, an ingress controller, and Cloudflare settings. Check the current official documentation for each component. Available controls, plan limits, and n8n Cloud controls vary. Raising a proxy timeout cannot make a slow downstream service faster. It also does nothing if Cloudflare closes the connection earlier. Longer connections consume resources and can make retries more expensive.</p>\n<p>If the workflow is long, unbounded, or prone to retries, stop extending the request timeout. Move the work out of the webhook path instead.</p>\n<h2 id=\"prevent-retries-from-creating-duplicate-work\">Prevent retries from creating duplicate work</h2>\n<p>Assume that a webhook delivery can be retried unless the sender explicitly guarantees otherwise. After a 524, the sender cannot reliably know whether n8n completed the work. Use a stable event or idempotency key and durable state to prevent duplicate jobs and side effects.</p>\n<ol><li>Validate the request and identify its event or idempotency key.</li><li>Atomically create a received or processing record if that key does not already exist.</li><li>If the key has a completed result, return or reuse that result.</li><li>If it is still processing, do not start a second job.</li><li>If it is marked failed, retry only under an explicit policy.</li><li>Mark completion after the important side effect succeeds. Record enough status to investigate failures.</li></ol>\n<p>Use a sender-supplied idempotency key when possible. If none exists, derive a stable event identifier from trusted event data. Do not generate a new random value for each retry. Store the key with a unique constraint in durable storage, such as PostgreSQL, before performing non-repeatable work.</p>\n<p>Do not rely on an n8n execution ID alone unless it stays stable across sender retries. Separate deliveries can receive separate executions. The exact transaction and lock behavior depends on the database and workflow design.</p>\n<h2 id=\"verify-the-fix\">Verify the fix</h2>\n<p>Verify the change through the real Cloudflare URL. Run the harmless test first, then test the real workflow with a controlled payload. Confirm both the timing and the execution result before declaring the issue fixed.</p>\n<ul><li>The minimal webhook returns promptly through Cloudflare.</li><li>The direct-origin comparison, when safely available, reaches the same instance and behaves consistently.</li><li>Cloudflare, proxy, and n8n records contain matching timestamps and the same correlation ID.</li><li>The real workflow finishes before the caller and proxy deadlines, or the caller receives a durable asynchronous acknowledgement instead.</li><li>Repeating the same event does not create a second job or repeat a non-repeatable side effect.</li><li>The final result is available through the agreed status, callback, or delivery mechanism without keeping the original connection open.</li></ul>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Start with the minimal webhook and compare timestamps across Cloudflare, the proxy, n8n, and the last workflow node. Change a timeout only for bounded synchronous work. Otherwise, acknowledge after durable job creation, process asynchronously, and make retries idempotent.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"can-n8n-finish-a-webhook-after-the-caller-receives-cloudflare-524\">Can n8n finish a webhook after the caller receives Cloudflare 524?</h3>\n<p>Yes. n8n can continue and finish if it accepted the request before Cloudflare closed the connection. Check the n8n execution record and downstream logs. A retry can then duplicate the work, so use durable state and idempotency controls.</p>\n<h3 id=\"should-i-increase-the-cloudflare-timeout-for-an-n8n-webhook\">Should I increase the Cloudflare timeout for an n8n webhook?</h3>\n<p>Only if the workflow is bounded, the caller can wait safely, and every layer supports the required deadline. A higher setting will not repair a stalled origin or slow downstream service. For long jobs, acknowledge durably and process them asynchronously.</p>\n<h3 id=\"how-can-i-test-an-n8n-webhook-without-cloudflare\">How can I test an n8n webhook without Cloudflare?</h3>\n<p>Use a safe direct-origin or internal route provided by your deployment. Send the same harmless request there and compare its status and timing with the Cloudflare URL. Do not expose an origin publicly just to bypass the proxy. The test can change TLS, routing, authentication, and access controls.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://community.n8n.io/t/webhook-cut-off-after-100-s-on-n8n-cloud-cloudflare-timeout-what-s-the-fix/171701?tl=es\" target=\"_blank\" rel=\"noopener noreferrer\">Webhook cut off after 100 s on n8n Cloud (Cloudflare timeout) — what’s the fix? - Questions - n8n Community</a> (community.n8n.io)</li><li><a href=\"https://community.n8n.io/t/webhook-production-url-returns-timeout-cloudflare-524-unable-to-validate-meta-webhook/290428?tl=zh_TW\" target=\"_blank\" rel=\"noopener noreferrer\">Webhook Production URL returns timeout (Cloudflare 524) – unable to validate Meta webhook - Questions - n8n Community</a> (community.n8n.io)</li></ul>"
  },
  {
    "id": "art-17",
    "slug": "n8n-credentials-lost-after-restart",
    "title": "n8n credentials lost after restart: diagnose, recover safely",
    "subtitle": "Learn how to tell whether n8n credentials vanished, became undecryptable, or sit on missing storage—and recover safely across Docker, SQLite, and PostgreSQL.",
    "excerpt": "n8n credentials usually survive a normal restart. When they seem to disappear, the instance may be using a new or empty database, unable to decrypt records with the current `N8N_ENCRYPTION_KEY`, or running workers with different storage or key settings. Before restoring, changing keys, or recreating credentials, preserve the database, volume, configuration, key source, and logs.",
    "description": "Learn how to tell whether n8n credentials vanished, became undecryptable, or sit on missing storage—and recover safely across Docker, SQLite, and PostgreSQL.",
    "keyword": "n8n credentials lost after restart",
    "category": "cybersecurity",
    "categoryLabel": "Cybersecurity",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Security & Systems Desk",
      "bio": "Practical Linux networking, container hardening, and zero-trust infrastructure playbooks."
    },
    "date": "2026-11-25",
    "displayDate": "Nov 25, 2026",
    "readingTime": "9 min read",
    "wordCount": 1863,
    "image": "https://tse1.mm.bing.net/th?q=n8n%20workflow%20editor%20on%20monitor&w=948&h=548&c=7",
    "imageAlt": "n8n credentials encryption and workflow editor view",
    "tags": [
      "n8n"
    ],
    "toc": [
      {
        "id": "a-restart-should-not-erase-n8n-credentials-identify-the-symptom-first",
        "title": "A restart should not erase n8n credentials—identify the symptom first",
        "level": 2
      },
      {
        "id": "before-you-start-preserve-evidence-and-check-persistence",
        "title": "Before you start: preserve evidence and check persistence",
        "level": 2
      },
      {
        "id": "the-encryption-key-must-remain-unchanged-across-the-deployment",
        "title": "The encryption key must remain unchanged across the deployment",
        "level": 2
      },
      {
        "id": "recover-the-least-risky-way-for-the-failure-you-found",
        "title": "Recover the least risky way for the failure you found",
        "level": 2
      },
      {
        "id": "missing-storage-wrong-mount-or-ephemeral-container",
        "title": "Missing storage, wrong mount, or ephemeral container",
        "level": 3
      },
      {
        "id": "changed-or-lost-encryption-key",
        "title": "Changed or lost encryption key",
        "level": 3
      },
      {
        "id": "one-worker-has-different-configuration",
        "title": "One worker has different configuration",
        "level": 3
      },
      {
        "id": "validate-the-recovery",
        "title": "Validate the recovery",
        "level": 2
      },
      {
        "id": "prevent-the-next-restart-from-repeating-the-incident",
        "title": "Prevent the next restart from repeating the incident",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "how-can-i-tell-deletion-from-an-encryption-key-mismatch",
        "title": "How can I tell deletion from an encryption-key mismatch?",
        "level": 3
      },
      {
        "id": "can-i-generate-a-new-n8n-encryption-key-to-recover-old-credentials",
        "title": "Can I generate a new `N8N_ENCRYPTION_KEY` to recover old credentials?",
        "level": 3
      },
      {
        "id": "why-do-credentials-work-in-one-n8n-worker-but-not-another",
        "title": "Why do credentials work in one n8n worker but not another?",
        "level": 3
      }
    ],
    "faqs": [
      {
        "question": "How can I tell deletion from an encryption-key mismatch?",
        "answer": "Check the expected database, not only the editor. If workflow and credential records are absent, investigate storage or database selection. If records remain but n8n cannot decrypt or use their secrets, preserve the original N8N_ENCRYPTION_KEY and a matching backup before changing anything."
      },
      {
        "question": "Can I generate a new `N8N_ENCRYPTION_KEY` to recover old credentials?",
        "answer": "No. A new key can protect credentials saved afterward, but it cannot decrypt values protected by the old key. Find the original key or restore a database backup paired with it. If both are lost, preserve the data and plan to recreate credentials."
      },
      {
        "question": "Why do credentials work in one n8n worker but not another?",
        "answer": "The workers may use different encryption keys, databases, data directories, versions, or other environment settings. Compare their effective configuration and mounted secrets. Remove the failing worker from service while correcting the deployment, then test a representative queued workflow."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">n8n credentials usually survive a normal restart. When they seem to disappear, the instance may be using a new or empty database, unable to decrypt records with the current <code>N8N_ENCRYPTION_KEY</code>, or running workers with different storage or key settings. Before restoring, changing keys, or recreating credentials, preserve the database, volume, configuration, key source, and logs.</p>\n<h2 id=\"a-restart-should-not-erase-n8n-credentials-identify-the-symptom-first\">A restart should not erase n8n credentials—identify the symptom first</h2>\n<p>A missing credential is an observation, not a diagnosis. The record may still exist while n8n cannot decrypt its secret. It may also be hidden by an account, project, permission, or deployment mismatch. Do not create replacement credentials until you know which case applies.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>What you observe</th><th>Likely cause</th><th>First safe check</th></tr></thead><tbody><tr><td>Credentials and workflows both disappeared</td><td>New or empty database, missing volume, or failed restore</td><td>Compare database identity, timestamps, and mounted paths with the previous deployment</td></tr><tr><td>Workflows remain, but credentials fail to load or save</td><td>Encryption-key mismatch or damaged credential data</td><td>Inspect startup and credential-use logs; preserve the original key</td></tr><tr><td>One worker fails while another works</td><td>Different key, database, data directory, or environment</td><td>Compare the effective configuration of every process</td></tr><tr><td>Credentials exist but are not visible in the editor</td><td>UI, permissions, project, or ownership issue</td><td>Check the account and project, then review server logs</td></tr><tr><td>Credentials vanish after container recreation but not a simple restart</td><td>Ephemeral storage or a different volume name</td><td>Inspect the running container or pod mount and database contents</td></tr></tbody></table></div>\n<p>A recreated container can start successfully against an empty database. The editor alone does not confirm that persistence works.</p>\n<h2 id=\"before-you-start-preserve-evidence-and-check-persistence\">Before you start: preserve evidence and check persistence</h2>\n<p>Before changing configuration, preserve evidence and confirm which storage n8n uses. Capture logs, the running n8n image and version, database settings, mounted volumes, file ownership, and the current key source. Take a database backup or filesystem snapshot first when supported. Never put the encryption key or credential values in a ticket, shell history, or shared log.</p>\n<ol><li>Inspect the n8n startup logs and the logs from the first failed credential use. Look for database connection or migration failures, encryption or decryption failures, permission errors, and messages about a different data directory. A generic successful-start message does not confirm that n8n opened the expected database.</li><li>Confirm the database in use. With SQLite, check the persistent n8n data directory and database file. With PostgreSQL, compare the host, database name, schema, and user with the previous deployment. An external PostgreSQL server does not help if the new container points to a different database or cannot complete migrations.</li><li>Inspect the mounts for the running container or pod. In Docker, compare the actual /home/node/.n8n mount with the expected one. Check whether a newly created named volume has a different name. In Compose, inspect the rendered configuration and the volume on the running container, not only the YAML or .env file you intended to use. In Kubernetes, check the pod mounts, PersistentVolumeClaim, namespace, and pod events.</li><li>Check ownership and access on the mounted directory. A present volume may still be unusable if n8n cannot read or write it. Record permissions before changing them. Check the current n8n documentation for the expected user and filesystem layout of the installed image.</li><li>Compare workflow names, credential records, and recent timestamps in the current database with a known backup or previous snapshot. If the database is empty or much older, stop changing the application and follow the missing-storage recovery path. If records are present but decryption fails, do not restore over them yet.</li></ol>\n<p>For a VM installation, check the service working directory and N8N_USER_FOLDER. Do not assume n8n uses the shell user&#x27;s home directory. For hosted n8n, follow the provider&#x27;s current backup, restore, export, and support procedures instead of inspecting infrastructure you do not control.</p>\n<h2 id=\"the-encryption-key-must-remain-unchanged-across-the-deployment\">The encryption key must remain unchanged across the deployment</h2>\n<p>Stored credential secrets, including API keys and OAuth tokens, depend on N8N_ENCRYPTION_KEY. n8n must start with the same key each time. Every process handling the same data must use it too. A changed key can make credentials look deleted, but a new key cannot decrypt records protected by the original.</p>\n<p>Keep the key out of ordinary logs and source control. Store it in the deployment&#x27;s secret manager or another controlled secret store. Keep a protected recovery copy. Settings and precedence can change between n8n releases, so check the current official n8n documentation for the installed version before moving the key.</p>\n<p>In Docker, persist the database separately from the container and provide the same key after every recreation. The n8n data directory, commonly /home/node/.n8n in Docker examples, must not exist only on the ephemeral container filesystem. Replacing a container must not silently replace that directory.</p>\n<p>In Docker Compose, keep the key in a protected environment or secret mechanism. Use a stable database volume or an external PostgreSQL service. Confirm the rendered service configuration and the actual volume on the running container. Changing .env does not necessarily change an already running container.</p>\n<p>In Kubernetes, store the key in a Secret. Inject it consistently into the main n8n process and every n8n-worker. Bind the database and required n8n data directory to persistent storage. Queue mode still requires compatible database access and matching encryption settings across processes.</p>\n<p>In hosted n8n, the provider normally manages the internal key and database. If you move data from hosted n8n to self-hosted n8n, do not assume the hosted key can transfer. Plan for credential re-entry unless the provider documents a supported migration path.</p>\n<h2 id=\"recover-the-least-risky-way-for-the-failure-you-found\">Recover the least risky way for the failure you found</h2>\n<p>Use the recovery path that matches the failure. Keep the affected instance stopped or isolated while preserving its database, volume, configuration, and logs. Reconnect the correct storage or restore the original key before importing or recreating anything.</p>\n<h3 id=\"missing-storage-wrong-mount-or-ephemeral-container\">Missing storage, wrong mount, or ephemeral container</h3>\n<ol><li>Preserve the current container, volume list, database connection details, and logs. Snapshot or copy any newly created database before replacing it.</li><li>Reattach the original persistent volume or point the service to the original PostgreSQL database. Correct the mount, namespace, claim, or Compose volume name without deleting the new volume.</li><li>Start one controlled n8n instance. Check whether the previous workflows and credential records return. If they do not, stop and compare database identity and timestamps again instead of creating credentials manually.</li></ol>\n<p>If the original storage was never persistent and no usable backup exists, encrypted credential values may be unrecoverable. Preserve the current workflows and configuration before re-entering credentials.</p>\n<h3 id=\"changed-or-lost-encryption-key\">Changed or lost encryption key</h3>\n<ol><li>Find the original key in the deployment secret store, protected configuration backup, previous host, or documented recovery copy. Preserve it exactly, including characters that the secret mechanism may treat specially.</li><li>Apply that original value to the main process and every worker. Then restart in a controlled way. A new key can protect credentials saved afterward, but it cannot decrypt values protected by the old key.</li><li>If the original key is genuinely lost, stop before editing the database or changing keys repeatedly. Restore a matching database-and-key backup if one exists. Without the original key or matching backup, n8n cannot normally recover the old encrypted values. Recreate credentials only after preserving the affected workflows and data.</li></ol>\n<p>Do not copy decrypted credential files or secrets into chat, tickets, shell history, or temporary public storage. If recovery exposes plaintext, use only the current official n8n procedure. Remove temporary plaintext copies immediately afterward.</p>\n<h3 id=\"one-worker-has-different-configuration\">One worker has different configuration</h3>\n<ol><li>Compare the effective environment and mounted secrets for the main process and every n8n-worker. Check N8N_ENCRYPTION_KEY, database host and name, schema, N8N_USER_FOLDER, and the n8n version.</li><li>Correct the deployment source, Secret, ConfigMap, or Compose definition. New pods and containers must receive identical supported values. Record the old configuration before restarting or rolling the affected processes.</li><li>Remove the failing worker from service while testing a representative queued execution through a working path. If it still fails after correction, inspect its mounted secret and database connectivity instead of changing credentials again.</li></ol>\n<h2 id=\"validate-the-recovery\">Validate the recovery</h2>\n<p>Credentials returning in the editor is useful evidence, but it does not confirm that decryption and execution work. Test a real, low-impact workflow and check every process that may handle it. Then test the restart or rollout method that caused the incident.</p>\n<ol><li>Open a representative credential without exposing its secret value. Run a small, low-impact workflow that uses it. Confirm that the execution succeeds.</li><li>Test one workflow handled by the main process. If you use queue mode, test another handled by a worker. Confirm that the expected credential resolves and no process reports a key or database error.</li><li>Restart one controlled process and repeat the test. Then test the actual container-recreation or pod-rollout method. Stop the rollout if credentials disappear, logs show a different database, or a process reports decryption failure.</li><li>Confirm that all processes use the same database and key without printing either value. Check the persistent volume, PostgreSQL backup status, or SQLite file backup for the installation you run.</li></ol>\n<h2 id=\"prevent-the-next-restart-from-repeating-the-incident\">Prevent the next restart from repeating the incident</h2>\n<p>Prevent a repeat by backing up the database and encryption key together. Keep access to both as tightly controlled as production access because the database contains encrypted secrets and operational data. Add a restart check that tests storage, the key, database access, migrations, and a harmless workflow.</p>\n<p>Back up the database and encryption key as a matched recovery set. Keep access to both as tightly controlled as production access because the database contains encrypted secrets and operational data.</p>\n<p>Add a restart check to deployment changes. It should verify that the expected mount is attached, the key is present, the database is reachable, migrations complete, and a harmless test workflow can resolve a non-production credential.</p>\n<p>Before restoring an older backup, snapshot the current instance. Restore the backup into an isolated database or temporary deployment. Compare workflows and credentials before any production cutover so newer data is not overwritten.</p>\n<p>Perform a small isolated restore test on a schedule. Record the n8n version, database type, volume layout, secret source, and current official n8n recovery steps. Review them whenever you upgrade or change deployment platforms.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Preserve the current instance first. Then determine whether records are missing, undecryptable, or isolated to one process. Restore the correct storage or original key before recreating credentials. If you restore a backup, test it separately so newer workflows and credentials remain recoverable.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"how-can-i-tell-deletion-from-an-encryption-key-mismatch\">How can I tell deletion from an encryption-key mismatch?</h3>\n<p>Check the expected database, not only the editor. If workflow and credential records are absent, investigate storage or database selection. If records remain but n8n cannot decrypt or use their secrets, preserve the original <code>N8N_ENCRYPTION_KEY</code> and a matching backup before changing anything.</p>\n<h3 id=\"can-i-generate-a-new-n8n-encryption-key-to-recover-old-credentials\">Can I generate a new <code>N8N_ENCRYPTION_KEY</code> to recover old credentials?</h3>\n<p>No. A new key can protect credentials saved afterward, but it cannot decrypt values protected by the old key. Find the original key or restore a database backup paired with it. If both are lost, preserve the data and plan to recreate credentials.</p>\n<h3 id=\"why-do-credentials-work-in-one-n8n-worker-but-not-another\">Why do credentials work in one n8n worker but not another?</h3>\n<p>The workers may use different encryption keys, databases, data directories, versions, or other environment settings. Compare their effective configuration and mounted secrets. Remove the failing worker from service while correcting the deployment, then test a representative queued workflow.</p>"
  },
  {
    "id": "art-18",
    "slug": "n8n-google-oauth-token-expired-7-days",
    "title": "n8n Google OAuth token expired after 7 days: fix it",
    "subtitle": "If your n8n Google OAuth token expired after 7 days, reconnect it, check the app’s Testing status, and fix the consent screen before reauthorizing.",
    "excerpt": "If an n8n Google credential stops working almost exactly seven days after authorization, the usual cause is a refresh token issued while an External Google OAuth app was in Testing—not a normal access-token timeout. Reconnect the credential for immediate recovery, then move the app to the appropriate published status and authorize it again. If the error appears immediately, affects only one workflow, or does not recur on a seven-day cycle, investigate the credential, scope, account, API, or redirect configuration instead.",
    "description": "If your n8n Google OAuth token expired after 7 days, reconnect it, check the app’s Testing status, and fix the consent screen before reauthorizing.",
    "keyword": "n8n google oauth token expired 7 days",
    "category": "cybersecurity",
    "categoryLabel": "Cybersecurity",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Security & Systems Desk",
      "bio": "Practical Linux networking, container hardening, and zero-trust infrastructure playbooks."
    },
    "date": "2026-11-24",
    "displayDate": "Nov 24, 2026",
    "readingTime": "8 min read",
    "wordCount": 1817,
    "image": "https://tse1.mm.bing.net/th?q=Google%20Cloud%20OAuth%20consent%20screen%20setup&w=948&h=548&c=7",
    "imageAlt": "Google Cloud OAuth consent screen settings for n8n credentials",
    "tags": [
      "n8n"
    ],
    "toc": [
      {
        "id": "why-the-google-credential-fails-after-seven-days",
        "title": "Why the Google credential fails after seven days",
        "level": 2
      },
      {
        "id": "before-you-start-confirm-the-diagnosis",
        "title": "Before you start: confirm the diagnosis",
        "level": 2
      },
      {
        "id": "reconnect-the-n8n-credential-safely",
        "title": "Reconnect the n8n credential safely",
        "level": 2
      },
      {
        "id": "move-the-app-out-of-testing-for-ongoing-workflows",
        "title": "Move the app out of Testing for ongoing workflows",
        "level": 2
      },
      {
        "id": "if-reauthorization-still-fails",
        "title": "If reauthorization still fails",
        "level": 2
      },
      {
        "id": "verify-the-fix-and-prevent-a-silent-recurrence",
        "title": "Verify the fix and prevent a silent recurrence",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "does-changing-google-oauth-from-testing-to-production-immediately-fix-the-existing-n8n-credential",
        "title": "Does changing Google OAuth from Testing to Production immediately fix the existing n8n credential?",
        "level": 3
      },
      {
        "id": "why-does-only-one-n8n-google-workflow-fail",
        "title": "Why does only one n8n Google workflow fail?",
        "level": 3
      },
      {
        "id": "can-i-fix-this-by-copying-a-google-access-token-into-n8n",
        "title": "Can I fix this by copying a Google access token into n8n?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Does changing Google OAuth from Testing to Production immediately fix the existing n8n credential?",
        "answer": "No. The refresh token already issued in Testing can retain its seven-day expiry. Change the status, reconnect the n8n credential, and run a controlled workflow test before relying on it for scheduled production work."
      },
      {
        "question": "Why does only one n8n Google workflow fail?",
        "answer": "That pattern does not prove a seven-day refresh-token failure. Check whether the workflow uses a different credential, Google account, scope, API, or resource. If several workflows share one credential and fail together near seven days, Testing status is more likely to be the cause."
      },
      {
        "question": "Can I fix this by copying a Google access token into n8n?",
        "answer": "No. An access token does not restore the refresh flow and is not a durable fix. Reauthorize the n8n Google credential through OAuth with the correct client, redirect URI, account, and scopes."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">If an n8n Google credential stops working almost exactly seven days after authorization, the usual cause is a refresh token issued while an External Google OAuth app was in Testing—not a normal access-token timeout. Reconnect the credential for immediate recovery, then move the app to the appropriate published status and authorize it again. If the error appears immediately, affects only one workflow, or does not recur on a seven-day cycle, investigate the credential, scope, account, API, or redirect configuration instead.</p>\n<h2 id=\"why-the-google-credential-fails-after-seven-days\">Why the Google credential fails after seven days</h2>\n<p>The seven-day pattern usually points to Google’s OAuth consent-screen Testing status. For an External app in Testing, Google says authorization by a test user expires seven days after consent, and the associated offline refresh authorization expires with it. Gmail, Sheets, Drive, and similar n8n nodes can then fail when the stored credential can no longer obtain a new access token.</p>\n<p>An access token is the short-lived credential used for an API request. When it expires, n8n should use the refresh token stored with the credential to request another access token. That exchange normally happens without another sign-in.</p>\n<p>A refresh token is different: it is the credential n8n uses to renew access tokens in the background. If Google expires or revokes it, n8n cannot repair the connection with another background refresh. You need to authorize the credential again.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Symptom</th><th>Likely meaning</th><th>Next action</th></tr></thead><tbody><tr><td>One request returns an access-token-expired or similar 401 response</td><td>The access token or refresh exchange may have failed temporarily</td><td>Inspect the execution and retry only after checking the credential</td></tr><tr><td>invalid_grant with Token has been expired or revoked</td><td>The refresh token is no longer usable</td><td>Reauthorize the credential</td></tr><tr><td>Several workflows fail about seven days after the same consent event</td><td>Testing-status expiry is the leading explanation</td><td>Check the Google Cloud project and consent-screen status</td></tr></tbody></table></div>\n<p>The existing token does not become permanent when you change the app later. If you publish the app after the seven-day token was issued, reconnect the n8n credential so Google grants a new token under the updated configuration.</p>\n<h2 id=\"before-you-start-confirm-the-diagnosis\">Before you start: confirm the diagnosis</h2>\n<p>Start with timing, then check the error and the Google Cloud project used by the OAuth client. A single Google 401 does not prove that the seven-day rule is involved.</p>\n<ol><li>Record when the credential last worked and when it was last authorized. A failure that returns about seven days after consent supports the Testing-status explanation.</li><li>Open the failed n8n execution and inspect the underlying Google response. invalid_grant and Token has been expired or revoked point more strongly to an unusable refresh token than to an ordinary expired access token.</li><li>Check whether several workflows using the same credential fail together. If Gmail, Sheets, or Drive nodes sharing that credential stop at roughly the same time, the credential is the likely common point. If only one workflow fails, inspect its node, account, resource, scopes, and API settings first.</li><li>In Google Cloud Console, open the project that owns the OAuth client configured in n8n. Check the OAuth consent screen or app-audience status. Checking a different project is a common source of confusion.</li><li>Confirm whether the app is External and still in Testing. Google documents that test-user authorizations expire seven days after consent, including the related offline refresh authorization.</li><li>Confirm whether the n8n deployment is Cloud or self-hosted before reconnecting. The callback URI and client setup differ between those deployment types.</li></ol>\n<p>Stop treating the seven-day explanation as established if the failure happens immediately, only after a scope change, or only for one Google account. Those patterns fit a redirect mismatch, denied consent, revoked access, replaced client, or changed permission more closely.</p>\n<h2 id=\"reconnect-the-n8n-credential-safely\">Reconnect the n8n credential safely</h2>\n<p>Reauthorization is the quickest reversible recovery. Keep the existing credential until the replacement connection works, especially when production workflows depend on it.</p>\n<ol><li>Note the credential name, the workflows that use it, the intended Google account, and the Google resource the workflow should access. For a business-critical workflow, prepare a controlled test rather than testing an unreviewed change against live data.</li><li>In n8n, open the Google credential used by the failing node and choose its OAuth reconnect or sign-in action. The label can vary by n8n version and credential type.</li><li>Sign in with the intended Google account. Review the requested scopes and approve them only when they match the workflow’s needs. Gmail, Drive, and Sheets access can require different scopes, and a scope change can trigger a new consent prompt.</li><li>If n8n asks for a client ID and client secret, verify that both belong to the same Google Cloud project whose consent screen you checked. Do not put an access token or refresh token in a client-secret field.</li><li>Confirm that the redirect URI shown by n8n is registered exactly in the Google OAuth client. For n8n Cloud, use the redirect URI and setup values shown in the current n8n Cloud credential instructions. For self-hosted n8n, use the callback URI generated for that installation together with its public URL configuration. A Cloud callback cannot be substituted for a self-hosted callback.</li><li>Save the credential and run a low-risk test against the same kind of Google resource used by the workflow. The expected result is a saved credential and a test execution without an OAuth error.</li><li>Only after that test succeeds, confirm or update the production workflows that reference the credential.</li></ol>\n<p>Reconnecting an existing credential normally preserves the credential identity selected by its workflows. Creating a separate credential can require you to edit each workflow node to select it. Keep the old credential until the replacement path is confirmed; remove or disable it only after checking that no workflow still depends on it.</p>\n<p>If Google returns redirect_uri_mismatch, stop authorizing and correct the registered callback. If it returns access_denied, check the selected account, test-user list, consent decision, and organization policy. If the app is reported as not configured, check that the OAuth client, consent screen, enabled Google APIs, and requested scopes belong to the same project.</p>\n<h2 id=\"move-the-app-out-of-testing-for-ongoing-workflows\">Move the app out of Testing for ongoing workflows</h2>\n<p>Testing is useful during development, but it is a poor fit for an unattended n8n workflow that must continue beyond the short refresh-token period. When the app is ready for ongoing use, move the consent-screen publishing status to Production, then reconnect the n8n credential.</p>\n<p>In Google Cloud Console, first identify the project used by n8n. Review the user type, publishing status, authorized domains, test users, requested scopes, and OAuth client. Google’s labels, publishing steps, and verification requirements can change, so check the current Google OAuth documentation and Google Cloud Console before publishing or submitting the app for review.</p>\n<p>Production does not remove every OAuth failure. Review or verification can still depend on the app, user type, requested scopes, audience, branding, and Google’s current policies. Sensitive or restricted scopes can require additional review. Do not rely on old tutorials for user limits or verification exceptions; confirm the current requirements for this project in Google’s documentation.</p>\n<p>For a Google Workspace organization, an Internal audience may fit a workflow limited to that organization. A personal account or an app serving users outside one Workspace organization may require an External configuration. The choice depends on who must authorize the app, not on whether n8n runs in Cloud or on your own infrastructure.</p>\n<p>Publishing does not rescue a refresh token that was already issued in Testing. Reauthorize after changing the status. If you cannot publish yet, a Testing setup requires planned reconnects and is not a durable unattended configuration.</p>\n<h2 id=\"if-reauthorization-still-fails\">If reauthorization still fails</h2>\n<p>Use the exact failure as the next branch in the diagnosis.</p>\n<ul><li>redirect_uri_mismatch: the callback registered in Google does not exactly match the URI n8n sends. Recheck whether the client is for n8n Cloud or self-hosted n8n, then correct the Google OAuth client rather than repeatedly authorizing.</li><li>access_denied: authorization was refused or blocked. Check the Google account, test-user configuration, consent decision, and organization policy.</li><li>An app-not-configured message: check that the OAuth client, consent screen, enabled Google APIs, and scopes are complete and belong to the project n8n actually uses.</li><li>invalid_grant immediately after reconnecting: check the client ID and current client secret, then authorize with the intended account. A replaced OAuth client cannot use tokens issued for the old client.</li></ul>\n<p>A password change, explicit Google account revocation, changed scopes, or provider-side token limits can also invalidate authorization. Those cases are not fixed by waiting seven days or merely changing Testing to Production. Replace the stale connection only when you have a working authorization path, then grant the scopes the workflow actually needs.</p>\n<p>Keep the current n8n and Google OAuth documentation available while troubleshooting. UI labels, callback requirements, and verification rules can change, so confirm the applicable instructions for your n8n deployment and Google Cloud project.</p>\n<h2 id=\"verify-the-fix-and-prevent-a-silent-recurrence\">Verify the fix and prevent a silent recurrence</h2>\n<p>After reconnecting, check the complete path rather than stopping at the Google consent page:</p>\n<ul><li>The n8n credential saves without an OAuth error.</li><li>A test node can read or write the intended Google resource.</li><li>The selected Google account owns or can access that resource.</li><li>The credential has the scopes the workflow needs.</li><li>A scheduled or production-like execution succeeds without manual sign-in.</li><li>Other workflows using the credential still reference the intended credential.</li><li>The Google project, OAuth client, consent screen, and n8n callback belong together.</li></ul>\n<p>For ongoing operations, add an n8n error-handling or Error Trigger workflow that alerts you when the Google credential fails. Test that alert separately. If the app remains in Testing, treat reconnecting as planned maintenance rather than assuming the credential will remain valid indefinitely.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Check the timing and the Google error first. If the credential fails with a refresh-token error about seven days after consent, reconnect it, publish the correct consent-screen configuration, authorize again, and complete a controlled workflow test before returning to unattended runs.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"does-changing-google-oauth-from-testing-to-production-immediately-fix-the-existing-n8n-credential\">Does changing Google OAuth from Testing to Production immediately fix the existing n8n credential?</h3>\n<p>No. The refresh token already issued in Testing can retain its seven-day expiry. Change the status, reconnect the n8n credential, and run a controlled workflow test before relying on it for scheduled production work.</p>\n<h3 id=\"why-does-only-one-n8n-google-workflow-fail\">Why does only one n8n Google workflow fail?</h3>\n<p>That pattern does not prove a seven-day refresh-token failure. Check whether the workflow uses a different credential, Google account, scope, API, or resource. If several workflows share one credential and fail together near seven days, Testing status is more likely to be the cause.</p>\n<h3 id=\"can-i-fix-this-by-copying-a-google-access-token-into-n8n\">Can I fix this by copying a Google access token into n8n?</h3>\n<p>No. An access token does not restore the refresh flow and is not a durable fix. Reauthorize the n8n Google credential through OAuth with the correct client, redirect URI, account, and scopes.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://vlstudio.app/blog/n8n-google-oauth-expires-7-days\" target=\"_blank\" rel=\"noopener noreferrer\">n8n Google OAuth Expires Every 7 Days: The Fix</a> (vlstudio.app)</li><li><a href=\"https://www.auroxatech.com/blog/n8n-google-credentials-expire\" target=\"_blank\" rel=\"noopener noreferrer\">n8n Google Credentials Expire Every 7 Days? | Auroxa Tech</a> (auroxatech.com)</li><li><a href=\"https://flowgenius.in/token-expired-error\" target=\"_blank\" rel=\"noopener noreferrer\">n8n Token Expired Error: Complete Fix Guide (Google, Microsoft, Slack) - flowgenius.in</a> (flowgenius.in)</li><li><a href=\"https://community.n8n.io/t/have-to-re-connect-google-oauth/8725?tl=en\" target=\"_blank\" rel=\"noopener noreferrer\">Have to re-connect Google OAuth - Questions - n8n Community</a> (community.n8n.io)</li></ul>"
  },
  {
    "id": "art-19",
    "slug": "n8n-webhook-duplicate",
    "title": "n8n webhook triggering twice: prove cause, stop repeats",
    "subtitle": "Diagnose an n8n webhook triggering twice by tracing requests, executions, retries, and side effects, then add idempotency checks to stop duplicate actions safely.",
    "excerpt": "An n8n webhook that seems to trigger twice can involve two HTTP requests, two n8n executions, or one execution that repeats a side effect. Compare requests, execution IDs, payloads, headers, timestamps, and logs before changing anything. Then fix the source and add an idempotency check before any irreversible action.",
    "description": "Diagnose an n8n webhook triggering twice by tracing requests, executions, retries, and side effects, then add idempotency checks to stop duplicate actions safely.",
    "keyword": "n8n webhook triggering twice duplicate",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Automation & Infrastructure Desk",
      "bio": "Engineering guides focused on reliable self-hosted workflows, reverse proxies, and production diagnostics."
    },
    "date": "2026-11-23",
    "displayDate": "Nov 23, 2026",
    "readingTime": "9 min read",
    "wordCount": 1927,
    "image": "https://tse1.mm.bing.net/th?q=n8n%20webhook%20workflow%20triggering%20twice&w=948&h=548&c=7",
    "imageAlt": "n8n webhook execution history diagnosing duplicate triggers",
    "tags": [
      "n8n",
      "Webhooks"
    ],
    "toc": [
      {
        "id": "what-you-are-seeing",
        "title": "What you are seeing",
        "level": 2
      },
      {
        "id": "before-you-start",
        "title": "Before you start",
        "level": 2
      },
      {
        "id": "correlate-the-request-execution-and-side-effect",
        "title": "Correlate the request, execution, and side effect",
        "level": 2
      },
      {
        "id": "check-the-test-and-production-webhook-urls",
        "title": "Check the Test and Production webhook URLs",
        "level": 2
      },
      {
        "id": "fix-the-source-then-protect-the-side-effect",
        "title": "Fix the source, then protect the side effect",
        "level": 2
      },
      {
        "id": "acknowledge-quickly-without-losing-the-event",
        "title": "Acknowledge quickly without losing the event",
        "level": 2
      },
      {
        "id": "test-the-fix-without-causing-another-duplicate",
        "title": "Test the fix without causing another duplicate",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "can-a-slow-n8n-webhook-response-cause-the-sender-to-send-the-request-twice",
        "title": "Can a slow n8n webhook response cause the sender to send the request twice?",
        "level": 3
      },
      {
        "id": "should-i-add-a-delay-node-to-stop-an-n8n-webhook-duplicate",
        "title": "Should I add a delay node to stop an n8n webhook duplicate?",
        "level": 3
      },
      {
        "id": "how-do-i-know-whether-test-and-production-webhook-urls-caused-the-duplicate",
        "title": "How do I know whether Test and Production webhook URLs caused the duplicate?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Can a slow n8n webhook response cause the sender to send the request twice?",
        "answer": "Yes. A sender may retry when acknowledgement is slow or unsuccessful, even while the first n8n execution continues. Check the provider’s current retry rules and response logs. Then acknowledge after durable receipt and use the event ID to prevent repeated processing."
      },
      {
        "question": "Should I add a delay node to stop an n8n webhook duplicate?",
        "answer": "No. A delay changes timing but doesn’t deduplicate. Two requests can still pass through, and concurrent executions can race before either finishes. Store a stable idempotency key with an atomic uniqueness check before the irreversible action. Then investigate the sender, URL, proxy, or workflow path."
      },
      {
        "question": "How do I know whether Test and Production webhook URLs caused the duplicate?",
        "answer": "Check the caller configuration, browser network log, proxy access log, and n8n executions for both paths. If one event reached both URLs, two configured endpoints received traffic. Keep only the intended URL, then repeat a controlled test."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">An n8n webhook that seems to trigger twice can involve two HTTP requests, two n8n executions, or one execution that repeats a side effect. Compare requests, execution IDs, payloads, headers, timestamps, and logs before changing anything. Then fix the source and add an idempotency check before any irreversible action.</p>\n<h2 id=\"what-you-are-seeing\">What you are seeing</h2>\n<p>First, determine whether the duplicate involves requests, executions, or actions. One business event can produce two visible executions, two emails or records, or two actions inside one execution. These cases differ, so each needs a different fix.</p>\n<p>A browser can submit twice after a refresh, double-click, repeated form submission, or client-side code that calls the submit handler twice. An OPTIONS request is usually a CORS preflight, not another business event. Compare its method and payload with the POST request before counting it as a duplicate. A sender may also retry when the first response is slow or unsuccessful, while the original n8n execution continues.</p>\n<p>Before changing the workflow, check one controlled event. Count n8n executions, then count downstream actions separately. Two executions with different execution IDs mean two deliveries reached n8n, or infrastructure exposed the request twice. One execution with multiple items may come from a split, loop, merge, or branch. One execution with one incoming item but duplicate emails or records usually means a later node ran twice, branch or merge logic is wrong, or a downstream retry occurred.</p>\n<h2 id=\"before-you-start\">Before you start</h2>\n<p>First, stop tests that could create real effects. Pause production tests that might send another email, charge a customer, create a booking, or write another record. Use a test destination or diagnostic table until you understand the duplicate path.</p>\n<p>Save the current workflow and relevant endpoint or proxy settings. This lets you roll back a change. Redact secrets from screenshots and logs. If both test and production endpoints might be configured, identify them before sending another request.</p>\n<p>The Webhook node’s response options and interface depend on your n8n version and deployment. Check the current official n8n documentation for your installation before changing response mode, status codes, queue behavior, or proxy settings.</p>\n<h2 id=\"correlate-the-request-execution-and-side-effect\">Correlate the request, execution, and side effect</h2>\n<p>Start by linking one request to one execution and one downstream action. Open the workflow’s Executions view and compare suspicious runs. Record each execution ID, start time, status, item count, and data visible at the Webhook node. Don’t rely on the editor alone; headers, raw payloads, and timestamps help more.</p>\n<p>Use this order:</p>\n<ol><li>Choose one business event and count its n8n executions.</li><li>Compare the execution IDs, start times, and incoming item counts.</li><li>Compare the raw payload, event ID, idempotency key, HTTP method, and relevant request headers.</li><li>Check the sender’s delivery or request log for the same time window.</li><li>Check the reverse-proxy or gateway access log, if one is in the request path.</li><li>Count downstream actions separately and inspect the provider’s request log.</li></ol>\n<p>For each request, retain the timestamp with timezone, HTTP method, path, response status, response time, request ID, event ID, relevant headers, and a redacted payload. A gateway may add its own request ID. That does not show how many requests the original sender made, so compare every available log.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Evidence</th><th>Likely direction</th><th>Next check</th></tr></thead><tbody><tr><td>Two requests with different event or request IDs</td><td>Sender, browser, or client behavior</td><td>Inspect delivery logs and submit behavior</td></tr><tr><td>Same event ID at close times, with a slow first response</td><td>Upstream retry</td><td>Check the sender’s response window and response log</td></tr><tr><td>OPTIONS followed by one POST</td><td>Preflight plus one business request</td><td>Compare methods and process only the business request</td></tr><tr><td>Test and Production URLs both receive traffic</td><td>Two configured endpoint paths</td><td>Check the caller and Webhook node URLs</td></tr><tr><td>One request in sender and proxy logs, two n8n executions</td><td>Infrastructure, registration, platform, or deployment issue</td><td>Preserve logs and check current n8n support guidance</td></tr><tr><td>One execution and two actions</td><td>Workflow logic or downstream retry</td><td>Inspect branches, loops, merges, and provider logs</td></tr></tbody></table></div>\n<p>Two n8n executions alone don’t prove an n8n bug. If the sender and proxy each show one request but n8n shows two executions milliseconds apart, stop editing the workflow repeatedly. Preserve the evidence. Similar cases have been reported as possible load-balancer or webhook-registration problems. Check current n8n service information and deployment-specific support channels before applying that explanation to your instance.</p>\n<h2 id=\"check-the-test-and-production-webhook-urls\">Check the Test and Production webhook URLs</h2>\n<p>First, confirm which endpoint received the event. Check the caller configuration, browser network log, proxy access log, and n8n executions for both paths. The Test URL is for listening while you test. The Production URL is for an active workflow. Labels and exact behavior can vary by n8n version and deployment, so verify the current official documentation for your installation.</p>\n<p>If the same event reached both paths, n8n didn’t duplicate one request. Two configured endpoints received traffic. Keep only the intended URL in the caller. Stop the test listener when testing ends. Send one controlled event to Production only after the workflow is ready.</p>\n<p>If every log shows one URL but n8n creates two executions, return to the request, proxy, deployment, and platform evidence. Don’t add a delay.</p>\n<figure class=\"article-inline-figure\"><img src=\"https://tse1.mm.bing.net/th?q=n8n%20webhook%20test%20production%20URLs%20screen&amp;w=624&amp;h=352&amp;c=7\" alt=\"An n8n webhook screen shows separate test and production URLs.\" width=\"624\" height=\"352\" loading=\"lazy\" referrerpolicy=\"no-referrer\"><figcaption>An n8n webhook screen shows separate test and production URLs.</figcaption></figure>\n<h2 id=\"fix-the-source-then-protect-the-side-effect\">Fix the source, then protect the side effect</h2>\n<p>Fix the cause shown by the evidence, then protect the action. Make the smallest reversible change. A delay changes timing but doesn’t deduplicate requests. Concurrent executions can still create the same record or send the same message.</p>\n<ol><li>If the sender retried, make the receiver acknowledge within the sender’s documented response window. Check the sender’s current retry rules instead of assuming providers behave alike. Keep processing behind an idempotency check.</li><li>If a browser or form submitted twice, prevent repeat submission while the request is pending and make the server-side event key unique. Disabling a button alone isn’t enough because the server must still reject the same event.</li><li>If both webhook URLs were configured, remove the unintended URL from the caller and test one endpoint at a time.</li><li>If a proxy or gateway is involved, compare its route, retry, and timeout settings with the sender’s request log. Change one setting at a time and keep the previous configuration for rollback.</li><li>If one execution performs the action twice, inspect loops, branches, merges, retries, and child-workflow calls. Add temporary diagnostic data before the action node. Remove or reduce that logging after you know the cause.</li></ol>\n<p>Put the idempotency gate before the irreversible action. Use a stable event identifier, such as the provider’s event ID. Store it in a database table with a uniqueness constraint, or another durable store suited to the deployment. Claim the key atomically when the event arrives. If it already exists, return success and stop before creating the record, charging the customer, booking the slot, or sending the notification. This makes repeated delivery harmless.</p>\n<p>A payload hash can help when the provider supplies no event ID. It is weaker when two legitimate events can have identical payloads. Prefer a documented event identifier. Include the event type or account scope when the same ID could occur in more than one context. A Google Sheet may suit a small, low-risk build. A transactional database is better for concurrent production requests because the claim must be atomic.</p>\n<h2 id=\"acknowledge-quickly-without-losing-the-event\">Acknowledge quickly without losing the event</h2>\n<p>Acknowledge quickly, but don’t rely on acknowledgement alone. For an important event, validate enough to identify it, record or enqueue it durably, acknowledge the request, and process it behind the idempotency gate. This reduces avoidable retries while keeping the event recoverable.</p>\n<p>The exact n8n response setup depends on the Webhook node, the Respond to Webhook node, your n8n version, and whether a queue or external worker is in front of the workflow. Check the current documentation for your deployment before changing it. The practical requirement is a quick intended response and a recoverable event before you claim successful receipt.</p>\n<p>Don’t return success before durable storage if losing the event would be unacceptable. Also avoid keeping the HTTP request open while a payment API, email provider, or other slow service works. The sender may retry while the original execution continues.</p>\n<p>Design acknowledgement and idempotency state together. If you acknowledge first and crash before storing the event, it can be lost. If you mark it processed before the action and crash during that action, a retry can be suppressed even though the action failed. For high-value actions, use durable states such as received, processing, and completed, with a recovery policy for interrupted work. Database and provider documentation for your stack should define the transaction and recovery details.</p>\n<h2 id=\"test-the-fix-without-causing-another-duplicate\">Test the fix without causing another duplicate</h2>\n<p>Test with a harmless action before restoring real effects. The expected result is one incoming request, one n8n execution, one idempotency record, and one controlled output. Replaying the same event shouldn’t create another action. A new event ID should process once, so you can distinguish deduplication from rejecting every event.</p>\n<ol><li>Disable or replace real email, payment, booking, ticket, and record-creation nodes with a test destination or diagnostic table.</li><li>Save the current workflow and endpoint or proxy configuration so you can roll back.</li><li>Create one synthetic payload with a clearly marked event ID such as diagnostic-event-001. Don’t reuse a production event ID unless the provider specifically supports safe replay.</li><li>Send it once to the intended Test URL or Production URL, not both. Capture the sender log, proxy log, webhook response, and n8n execution ID.</li><li>Confirm that the response arrives within the sender’s documented window and that the event is durably recorded.</li><li>Replay the exact same payload and headers once. Confirm that a second delivery doesn’t create another action.</li><li>Send a new event ID and confirm that it is processed once. This distinguishes deduplication from rejecting every event.</li><li>Restore the real downstream nodes only after both checks pass. Monitor request counts, execution counts, idempotency conflicts, response times, and downstream results.</li></ol>\n<p>If one test request still creates two executions, stop production testing. Compare sender, proxy, and n8n counts again. If the counts are correct but the action is still doubled, trace the node path and the provider’s request log. Keep the test destination in place until both duplicate-delivery and duplicate-action cases are explained.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Start with the logs, not a delay. Identify whether the sender, URL, infrastructure, n8n execution, or workflow path produced the duplicate. Then make the smallest reversible fix and keep an atomic idempotency check before every irreversible action.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"can-a-slow-n8n-webhook-response-cause-the-sender-to-send-the-request-twice\">Can a slow n8n webhook response cause the sender to send the request twice?</h3>\n<p>Yes. A sender may retry when acknowledgement is slow or unsuccessful, even while the first n8n execution continues. Check the provider’s current retry rules and response logs. Then acknowledge after durable receipt and use the event ID to prevent repeated processing.</p>\n<h3 id=\"should-i-add-a-delay-node-to-stop-an-n8n-webhook-duplicate\">Should I add a delay node to stop an n8n webhook duplicate?</h3>\n<p>No. A delay changes timing but doesn’t deduplicate. Two requests can still pass through, and concurrent executions can race before either finishes. Store a stable idempotency key with an atomic uniqueness check before the irreversible action. Then investigate the sender, URL, proxy, or workflow path.</p>\n<h3 id=\"how-do-i-know-whether-test-and-production-webhook-urls-caused-the-duplicate\">How do I know whether Test and Production webhook URLs caused the duplicate?</h3>\n<p>Check the caller configuration, browser network log, proxy access log, and n8n executions for both paths. If one event reached both URLs, two configured endpoints received traffic. Keep only the intended URL, then repeat a controlled test.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://www.linkedin.com/posts/usman-abbas-automation-developer_n8n-automation-workflowautomation-activity-7508862014342230017-P0iO\" target=\"_blank\" rel=\"noopener noreferrer\">Preventing Duplicate Webhook Firing in n8n Workflows | Usman Abbas posted on the topic | LinkedIn</a> (linkedin.com)</li><li><a href=\"https://community.n8n.io/t/webhook-receiving-duplicate-executions-doubling-execution-count/197126\" target=\"_blank\" rel=\"noopener noreferrer\">Webhook receiving duplicate executions, doubling execution count - Questions - n8n Community</a> (community.n8n.io)</li><li><a href=\"https://metaflowkit.com/n8n-webhook-fires-twice\" target=\"_blank\" rel=\"noopener noreferrer\">Why Your n8n Webhook Fires Twice and How to Stop It</a> (metaflowkit.com)</li></ul>"
  },
  {
    "id": "art-20",
    "slug": "n8n-econnrefused-vs-timeout-fix",
    "title": "n8n ECONNREFUSED vs timeout: fix connections safely",
    "subtitle": "Learn to distinguish n8n ECONNREFUSED from a timeout, test DNS, TCP, and HTTP from the failing runtime, and fix the right layer safely.",
    "excerpt": "`ECONNREFUSED` means TCP reached an address, but no service accepted the requested port. A connection timeout means n8n received no reply within the wait period. Save the original error and execution environment. Then test DNS, TCP, and HTTP from the exact container, pod, host, or queue worker involved. Change only the layer those tests support. Verify the real n8n node without masking the cause with retries, longer timeouts, or disabled TLS checks.",
    "description": "Learn to distinguish n8n ECONNREFUSED from a timeout, test DNS, TCP, and HTTP from the failing runtime, and fix the right layer safely.",
    "keyword": "n8n econnrefused vs timeout fix",
    "category": "web-development",
    "categoryLabel": "Web Development",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Cloud & Routing Desk",
      "bio": "Troubleshooting guides for reverse proxies, TLS routing, and self-hosted PaaS deployments."
    },
    "date": "2026-11-22",
    "displayDate": "Nov 22, 2026",
    "readingTime": "8 min read",
    "wordCount": 1689,
    "image": "https://tse1.mm.bing.net/th?q=n8n%20HTTP%20Request%20node%20editor&w=948&h=548&c=7",
    "imageAlt": "n8n HTTP Request node diagnosing connection refusal vs timeout",
    "tags": [
      "n8n"
    ],
    "toc": [
      {
        "id": "is-n8n-being-refused-or-is-it-waiting-for-a-reply",
        "title": "Is n8n being refused, or is it waiting for a reply?",
        "level": 2
      },
      {
        "id": "before-you-start-confirm-the-destination-and-execution-environment",
        "title": "Before you start: confirm the destination and execution environment",
        "level": 2
      },
      {
        "id": "run-dns-tcp-and-http-tests-from-the-n8n-runtime",
        "title": "Run DNS, TCP, and HTTP tests from the n8n runtime",
        "level": 2
      },
      {
        "id": "fix-the-layer-that-caused-the-refusal-or-timeout",
        "title": "Fix the layer that caused the refusal or timeout",
        "level": 2
      },
      {
        "id": "verify-the-workflow-and-record-what-happened",
        "title": "Verify the workflow and record what happened",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "why-does-localhost-cause-econnrefused-in-n8n-docker-setups",
        "title": "Why does `localhost` cause `ECONNREFUSED` in n8n Docker setups?",
        "level": 3
      },
      {
        "id": "does-a-successful-nc-test-prove-that-the-n8n-http-request-node-will-work",
        "title": "Does a successful `nc` test prove that the n8n HTTP Request node will work?",
        "level": 3
      },
      {
        "id": "why-can-the-docker-host-reach-an-api-while-n8n-cannot",
        "title": "Why can the Docker host reach an API while n8n cannot?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Why does `localhost` cause `ECONNREFUSED` in n8n Docker setups?",
        "answer": "localhost usually points to the n8n container itself, not the host or another service. The request can therefore reach a network namespace where nothing listens on that port. Use the target service name on the shared Docker network, or the approved host gateway when the service runs on the host. Confirm the choice with a TCP test from the n8n container."
      },
      {
        "question": "Does a successful `nc` test prove that the n8n HTTP Request node will work?",
        "answer": "No. nc confirms only that TCP connected to an address and port. The HTTP path, method, credentials, proxy route, response behavior, and TLS certificate can still fail. Follow it with a bounded curl request using the same protocol and hostname. Then run the actual n8n node."
      },
      {
        "question": "Why can the Docker host reach an API while n8n cannot?",
        "answer": "The host and n8n container may use different DNS settings, routes, firewall treatment, proxy variables, or network attachments. Queue mode can create the same difference between the worker and main process. Run the checks from the container or worker that executed the workflow."
      }
    ],
    "contentHtml": "<p class=\"article-lead\"><code>ECONNREFUSED</code> means TCP reached an address, but no service accepted the requested port. A connection timeout means n8n received no reply within the wait period. Save the original error and execution environment. Then test DNS, TCP, and HTTP from the exact container, pod, host, or queue worker involved. Change only the layer those tests support. Verify the real n8n node without masking the cause with retries, longer timeouts, or disabled TLS checks.</p>\n<h2 id=\"is-n8n-being-refused-or-is-it-waiting-for-a-reply\">Is n8n being refused, or is it waiting for a reply?</h2>\n<p>The error type chooses the first test, but it doesn&#x27;t identify the final cause. A refusal often means a wrong port, stopped service, or listener on another interface. A timeout more often involves filtering, routing, proxy behavior, egress rules, or a target that accepts traffic without replying.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Symptom</th><th>Likely layer</th><th>First safe test</th></tr></thead><tbody><tr><td>ECONNREFUSED</td><td>TCP reached an address, but no process accepted the port</td><td>Test the exact host and port with nc</td></tr><tr><td>Connection timeout</td><td>Packets or replies are delayed, filtered, or lost</td><td>Test DNS, then TCP with a bounded timeout</td></tr><tr><td>ENOTFOUND or a DNS error</td><td>The hostname cannot be resolved</td><td>Run a DNS lookup in the n8n runtime</td></tr><tr><td>TLS or certificate error</td><td>TCP and usually HTTP reached the target, but TLS validation failed</td><td>Check the protocol, certificate name, and trust chain</td></tr><tr><td>HTTP 401, 403, or 404</td><td>The network path works; the application rejected the request</td><td>Check credentials, path, method, and proxy routing</td></tr></tbody></table></div>\n<p>Before changing the node, save the complete original error, timestamp, workflow and execution IDs, node name, exact URL, hostname, port, protocol, and HTTP method. Record whether the execution used the main n8n process, a Docker container, a Kubernetes pod, or a queue-mode worker. Keep tokens and authorization headers out of screenshots and command output.</p>\n<p>A refusal suggests that the route may have reached the destination, but nothing is listening on that port. A timeout has several possible causes. Don&#x27;t mask either symptom with retries, a much longer timeout, or disabled TLS verification before you understand the failure.</p>\n<h2 id=\"before-you-start-confirm-the-destination-and-execution-environment\">Before you start: confirm the destination and execution environment</h2>\n<p>First confirm the destination n8n actually uses. Don&#x27;t rely on the URL you remember configuring. Inspect the HTTP Request node, URL-building expressions, credentials, and proxy settings. These details determine where the request runs and which path it takes.</p>\n<p>Write down:</p>\n<ul><li>The final protocol, such as http or https.</li><li>The hostname and port, including non-default ports.</li><li>The path and method.</li><li>Proxy-related node options and HTTP_PROXY, HTTPS_PROXY, or ALL_PROXY environment variables. These can change the outbound route.</li><li>The runtime that executed the request and its network attachments.</li></ul>\n<p>localhost means the current network namespace. It doesn&#x27;t automatically mean the machine running n8n. In Docker, localhost inside the n8n container normally points back to that container. In Docker Compose, another service is usually reached by its Compose service name on the shared Docker network. In Kubernetes, use the appropriate Kubernetes Service DNS name and port. Don&#x27;t assume the node or pod address.</p>\n<p>If n8n uses queue mode, inspect the worker that ran the failed job. The main process and worker can have different DNS, routes, environment variables, proxy settings, or network attachments. Run the checks from the worker, not only from the n8n editor or host.</p>\n<p>Stop if the final URL, execution runtime, or original error is unclear. Those details decide whether to test DNS, TCP, HTTP, a proxy, or the application.</p>\n<h2 id=\"run-dns-tcp-and-http-tests-from-the-n8n-runtime\">Run DNS, TCP, and HTTP tests from the n8n runtime</h2>\n<p>Run every check inside the failing container or pod. If n8n runs directly on a host or worker, use that system instead. A laptop or Docker host can have different DNS, routes, proxy settings, and firewall treatment, so its successful test doesn&#x27;t validate the n8n runtime.</p>\n<ol><li>Open a shell in the runtime that made the request. Use the actual container or pod name.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Docker shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker exec -it &lt;n8n-container&gt; sh</code></pre></div>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Kubernetes shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">kubectl exec -it &lt;n8n-pod&gt; -- sh</code></pre></div>\n<p>If the image has no shell or diagnostic tools, use a temporary diagnostic container attached to the same network or pod. Follow your platform&#x27;s current documentation. Don&#x27;t install packages permanently just to investigate unless that change is approved.</p>\n<ol start=\"2\"><li>Test DNS for the exact hostname.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">DNS lookup</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">getent hosts &lt;hostname&gt;</code></pre></div>\n<p>If getent isn&#x27;t available, use nslookup or dig when present. No result means a DNS or hostname problem. A returned address confirms name resolution only. It doesn&#x27;t show that the port is reachable.</p>\n<ol start=\"3\"><li>Test the TCP port with a bounded wait.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">TCP check</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">nc -vz -w 5 &lt;hostname&gt; &lt;port&gt;</code></pre></div>\n<p>A successful connection shows that something accepted TCP on that address and port. It doesn&#x27;t validate the HTTP path, authentication, proxy route, or TLS handshake. A refusal supports a stopped service, wrong port, or listener bound to another interface. A timeout suggests filtering, routing, an egress rule, or a silent intermediary.</p>\n<ol start=\"4\"><li>Test the configured protocol and path without printing secrets.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">HTTP check</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">curl --connect-timeout 5 --max-time 15 -sS -D - -o /dev/null https://&lt;hostname&gt;:&lt;port&gt;/&lt;path&gt;</code></pre></div>\n<p>Use http:// when that is the configured protocol. A response status shows that the request reached an HTTP-speaking endpoint. A redirect may indicate a reverse proxy. TLS errors show that TCP connected, but certificate, protocol, or trust validation failed. If the earlier checks succeed but this request times out, examine the HTTP server, proxy route, request path, or response handling.</p>\n<h2 id=\"fix-the-layer-that-caused-the-refusal-or-timeout\">Fix the layer that caused the refusal or timeout</h2>\n<p>Make one reversible change supported by the evidence. Repeat the same bounded test afterward. Avoid broad firewall changes, permanent retries, and disabled certificate checks as first responses.</p>\n<ol><li>For ECONNREFUSED, check the target service&#x27;s running state, listening interface, and configured port. Compare the n8n URL with the service configuration. If the service is stopped, restore it through the normal deployment process. If the port is wrong, change only the n8n URL or environment value that supplied it. Then rerun the TCP test.</li></ol>\n<p>If n8n is in Docker, replace an invalid localhost target with the correct Compose service name when both services share a Docker network. If the target is on the host, use the host address or the platform-supported host gateway for your installation. Don&#x27;t guess a new port. Confirm it from the service or deployment configuration.</p>\n<ol start=\"2\"><li>For a timeout, check these items in order: DNS result, destination address, egress rule, firewall rules, proxy requirement, and reverse-proxy route. If outbound traffic must use a proxy, configure the n8n node or approved environment variables instead of bypassing the policy. If a Kubernetes NetworkPolicy blocks egress, make the narrowest policy change for the required destination and port. Then retest.</li><li>If TCP succeeds but HTTP fails, inspect the reverse proxy and application route. Nginx, Traefik, Cloudflare, or another intermediary may expose one hostname while forwarding to a different internal service. Confirm the host header, path, method, and upstream health. A 404 or 401 means the network path works; it isn&#x27;t a connection failure.</li><li>If HTTPS reaches the server but TLS validation fails, use the correct hostname and certificate chain. Install the needed trust certificate in the approved runtime or correct the endpoint&#x27;s certificate. Don&#x27;t disable TLS verification to make the node pass. That removes the protection you need.</li></ol>\n<p>If the same bounded test still fails after one targeted change, stop changing settings and keep the evidence. Repeated edits make the changed layer unclear.</p>\n<h2 id=\"verify-the-workflow-and-record-what-happened\">Verify the workflow and record what happened</h2>\n<p>Verification requires rerunning the same n8n HTTP Request node from the same execution environment. Seeing that the editor loads isn&#x27;t enough. Repeat the diagnostic checks first. Then run the workflow with the real method, path, credentials, and expected request body.</p>\n<p>Confirm that:</p>\n<ul><li>The execution uses the intended main process or queue worker.</li><li>The resolved hostname and port are correct for that environment.</li><li>The node receives the expected HTTP status and response shape.</li><li>Authentication still works without exposing the credential.</li><li>A reverse proxy doesn&#x27;t redirect the request to an unintended host.</li><li>TLS validation remains enabled.</li><li>The workflow doesn&#x27;t depend on a host-only URL that workers can&#x27;t reach.</li></ul>\n<p>For a long-running endpoint, an asynchronous workflow can avoid holding one HTTP connection open throughout the operation. One documented pattern is to accept the request, return a job identifier, and poll or resume later. This is an application-design change, not a replacement for fixing a broken route.</p>\n<p>Record the original error and UTC timestamp. Also record the node and execution IDs, runtime identity, URL with secrets removed, DNS result, resolved address, TCP result, HTTP status or bounded timeout, proxy involvement, and exact reversible change. If you need escalation, include the remaining error and say whether the failure occurred only on workers, only through a proxy, or only in one environment.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Run the checks from the runtime that failed. Change only the layer supported by the evidence, then rerun the actual n8n node. If the bounded test still fails, roll back the targeted change and escalate with the recorded execution details instead of masking the problem.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"why-does-localhost-cause-econnrefused-in-n8n-docker-setups\">Why does <code>localhost</code> cause <code>ECONNREFUSED</code> in n8n Docker setups?</h3>\n<p><code>localhost</code> usually points to the n8n container itself, not the host or another service. The request can therefore reach a network namespace where nothing listens on that port. Use the target service name on the shared Docker network, or the approved host gateway when the service runs on the host. Confirm the choice with a TCP test from the n8n container.</p>\n<h3 id=\"does-a-successful-nc-test-prove-that-the-n8n-http-request-node-will-work\">Does a successful <code>nc</code> test prove that the n8n HTTP Request node will work?</h3>\n<p>No. <code>nc</code> confirms only that TCP connected to an address and port. The HTTP path, method, credentials, proxy route, response behavior, and TLS certificate can still fail. Follow it with a bounded <code>curl</code> request using the same protocol and hostname. Then run the actual n8n node.</p>\n<h3 id=\"why-can-the-docker-host-reach-an-api-while-n8n-cannot\">Why can the Docker host reach an API while n8n cannot?</h3>\n<p>The host and n8n container may use different DNS settings, routes, firewall treatment, proxy variables, or network attachments. Queue mode can create the same difference between the worker and main process. Run the checks from the container or worker that executed the workflow.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://www.purist.online/pages/blog/n8n-http-request-timeout\" target=\"_blank\" rel=\"noopener noreferrer\">n8n HTTP Request Timeout and Aborted Errors: Fixes | PURIST</a> (purist.online)</li><li><a href=\"https://devidevs.com/blog/n8n-webhook-timeout-troubleshooting\" target=\"_blank\" rel=\"noopener noreferrer\">n8n Webhook Timeout Errors: Complete Troubleshooting Guide | DeviDevs</a> (devidevs.com)</li></ul>"
  },
  {
    "id": "art-21",
    "slug": "paperless-ngx-consumer-not-picking-up-files",
    "title": "Paperless-ngx consumer not picking up files: trace and fix",
    "subtitle": "Paperless-ngx consumer not picking up files? Trace one file from the consume directory to Docker, logs, and import, then fix ingestion safely.",
    "excerpt": "If Paperless-ngx is not picking up files, trace one completed test file through each stage. Check the host folder, Docker mount, consumer discovery, OCR, and import. Verify the active path, container visibility, user, and permissions. Then make one small, reversible fix and test again with a new file.",
    "description": "Paperless-ngx consumer not picking up files? Trace one file from the consume directory to Docker, logs, and import, then fix ingestion safely.",
    "keyword": "paperless ngx consumer not picking up files",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Automation & Infrastructure Desk",
      "bio": "Engineering guides focused on reliable self-hosted workflows, reverse proxies, and production diagnostics."
    },
    "date": "2026-11-20",
    "displayDate": "Nov 20, 2026",
    "readingTime": "8 min read",
    "wordCount": 1651,
    "image": "https://tse1.mm.bing.net/th?q=Paperless-ngx%20document%20scanner%20workflow&w=948&h=548&c=7",
    "imageAlt": "Paperless-ngx document consumer directory and scanner workflow",
    "tags": [
      "Paperless-ngx",
      "Docker"
    ],
    "toc": [
      {
        "id": "is-the-consumer-missing-the-file-or-failing-after-it-finds-it",
        "title": "Is the consumer missing the file, or failing after it finds it?",
        "level": 2
      },
      {
        "id": "before-you-start-prove-the-active-consume-path-and-mount",
        "title": "Before you start: prove the active consume path and mount",
        "level": 2
      },
      {
        "id": "check-the-container-user-permissions-polling-and-logs",
        "title": "Check the container user, permissions, polling, and logs",
        "level": 2
      },
      {
        "id": "check-the-file-when-it-is-visible-but-no-document-appears",
        "title": "Check the file when it is visible but no document appears",
        "level": 2
      },
      {
        "id": "apply-the-smallest-fix-and-verify-it-without-duplicates",
        "title": "Apply the smallest fix and verify it without duplicates",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "why-does-paperless-ngx-consume-files-at-startup-but-ignore-new-ones",
        "title": "Why does Paperless-ngx consume files at startup but ignore new ones?",
        "level": 3
      },
      {
        "id": "what-permissions-does-the-paperless-ngx-consumer-need",
        "title": "What permissions does the Paperless-ngx consumer need?",
        "level": 3
      },
      {
        "id": "what-does-it-mean-if-the-file-disappears-but-no-document-appears",
        "title": "What does it mean if the file disappears but no document appears?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Why does Paperless-ngx consume files at startup but ignore new ones?",
        "answer": "That pattern separates startup discovery from later filesystem events. If files process after a restart but new files do not, inspect the watched filesystem and consider PAPERLESS_CONSUMER_POLLING, especially for NFS or another network share. Confirm the active environment and release-specific behavior before changing it."
      },
      {
        "question": "What permissions does the Paperless-ngx consumer need?",
        "answer": "The consumer needs to traverse the consume directory and read the document. It may also need directory write access to remove or move a handled file. Check the numeric container identity and host ownership first. If they differ, review USERMAP_UID and USERMAP_GID instead of applying broad recursive changes."
      },
      {
        "question": "What does it mean if the file disappears but no document appears?",
        "answer": "The file may have moved beyond discovery, so ingestion is not necessarily complete. Check consumer and worker logs, the Paperless document list, and OCR, parsing, Redis, and PostgreSQL errors before retrying. Re-adding it too early can create a duplicate if the original task is still finishing."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">If Paperless-ngx is not picking up files, trace one completed test file through each stage. Check the host folder, Docker mount, consumer discovery, OCR, and import. Verify the active path, container visibility, user, and permissions. Then make one small, reversible fix and test again with a new file.</p>\n<h2 id=\"is-the-consumer-missing-the-file-or-failing-after-it-finds-it\">Is the consumer missing the file, or failing after it finds it?</h2>\n<p>A missing document can fail at several layers. The file may stay on the host, fail to mount, remain unseen by the consumer, or fail after discovery. A file that disappears may have entered OCR, parsing, or import without producing a searchable document.</p>\n<p>Use one small PDF created locally on the same host as Docker. Name it something simple, such as paperless-test.pdf. Keep the original outside the consume directory until the result is clear. Do not use a scanner or network share for this first test. Do not use a file that is still being written.</p>\n<p>Follow the evidence in order:</p>\n<ul><li>The file is absent on the host: check the transfer or source application.</li><li>The file exists on the host but not inside the container: check the active path and volume mount.</li><li>The container can see it but the consumer does nothing: check consumer settings, polling, permissions, and logs.</li><li>The file disappears but no document appears: check consumer, worker, OCR, parser, Redis, and PostgreSQL logs before retrying it.</li><li>The test document appears and is searchable: ingestion works. Compare the original source, filename, timing, and share with the known-good test.</li></ul>\n<h2 id=\"before-you-start-prove-the-active-consume-path-and-mount\">Before you start: prove the active consume path and mount</h2>\n<p>This workflow assumes a self-hosted installation that you can inspect, commonly Docker Compose. Deployment details vary, so use the running configuration instead of an old Compose file or a browser directory name. If you do not use Compose, use your platform&#x27;s equivalent commands.</p>\n<ol><li>From the directory containing the active Compose file, render the resolved configuration. This includes substitutions from environment files.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker compose config</code></pre></div>\n<p>Find the volume associated with the consume directory. The left side is the host path. The right side is the container path. /usr/src/paperless/consume is usual in Docker setups, but the active mount is authoritative.</p>\n<ol start=\"2\"><li>Identify the running services and containers.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker compose ps\ndocker ps --format &#x27;table {{.Names}}\\t{{.Image}}\\t{{.Status}}&#x27;</code></pre></div>\n<p>Use the service that runs the Paperless consumer. Do not assume its name is webserver, worker, or paperless.</p>\n<ol start=\"3\"><li>Put the finished local test file in the host directory shown by the resolved mount. Confirm that it exists there.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">ls -l /path/to/host/consume/paperless-test.pdf</code></pre></div>\n<ol start=\"4\"><li>Check for the same file inside the running consumer container. Substitute the actual container name and container path.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker exec -it CONTAINER_NAME sh -lc &#x27;ls -l /container/path/to/consume/paperless-test.pdf&#x27;</code></pre></div>\n<p>If the host listing succeeds but the container listing fails, stop. Correct the bind mount or the path used by the file-producing process. Then repeat the visibility test. Restarting Paperless without fixing that boundary only repeats the failure. If the file is visible inside the container, continue to the consumer and permission checks.</p>\n<h2 id=\"check-the-container-user-permissions-polling-and-logs\">Check the container user, permissions, polling, and logs</h2>\n<p>The consumer must traverse the consume directory and read the file. To remove or move a handled file, it also needs write access to that directory. Check the container identity and ownership before changing settings. Paperless documentation points to USERMAP_UID and USERMAP_GID when host and container users or groups differ.</p>\n<ol><li>Inspect the container identity and permissions on the directory and test file.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker exec -it CONTAINER_NAME sh -lc &#x27;id; ls -ld /container/path/to/consume; ls -l /container/path/to/consume/paperless-test.pdf&#x27;</code></pre></div>\n<p>On the host, inspect numeric ownership and mode:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">stat -c &#x27;%U %G %u:%g %a %n&#x27; /path/to/host/consume /path/to/host/consume/paperless-test.pdf</code></pre></div>\n<p>The directory must allow traversal and, when required, writing. If identities or modes do not match, change only the relevant owner, group, or access setting. First confirm the intended values for your installation. Do not start with recursive chown or broad chmod commands.</p>\n<ol start=\"2\"><li>Read recent logs for the consumer and worker services. Use the service names shown by docker compose ps.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker compose logs --since=10m SERVICE_NAME</code></pre></div>\n<p>The exact message varies by release. Discovery or permission messages point back to the mount, ownership, or access check. OCR and parser messages mean the file was found and failed later. Redis or PostgreSQL messages indicate downstream trouble, not a missing host file.</p>\n<p>Before step 3, check service status and recent logs. The consumer may be stopped or repeatedly restarting. A restart alone does not prove that it is healthy.</p>\n<ol start=\"3\"><li>Compare startup behavior with later behavior. If files present at startup process but new files are ignored, suspect filesystem-event watching, especially on a network filesystem. Paperless documentation recommends PAPERLESS_CONSUMER_POLLING for this symptom. Polling disables filesystem-change listening and checks the directory manually instead. A report involving NFS describes the same startup-only pattern, but it is only a deployment clue.</li><li>Check the environment file and running configuration for PAPERLESS_CONSUMER_POLLING before changing it. If you change it, recreate or restart the relevant services according to your Compose setup. Then repeat the one-file test. Confirm the setting&#x27;s behavior against current official documentation for your installed release.</li></ol>\n<p>Do not delete the consume directory, purge queues, or manually reprocess files while the original job may still run. These actions can destroy evidence or create duplicates.</p>\n<h2 id=\"check-the-file-when-it-is-visible-but-no-document-appears\">Check the file when it is visible but no document appears</h2>\n<p>Visibility inside the container proves the mount works, not the import. Use the next log event to separate consumer discovery from OCR, parsing, and downstream processing. Check the test file first, then compare it with the original source file.</p>\n<p>Check both files:</p>\n<ul><li>Use a supported type for your installation, such as a normal PDF, rather than an archive or application-specific file.</li><li>Avoid unusual punctuation, very long names, and names that begin with a temporary-file pattern.</li><li>Confirm that the file is not zero bytes and opens in another program.</li><li>Copy a completed file into the consume directory. Do not expose one that is still being written.</li><li>Put the test at the top level unless recursive scanning is deliberately configured. PAPERLESS_CONSUMER_RECURSIVE controls subdirectory scanning. Without it, a nested file may be ignored.</li></ul>\n<p>If the local test works but a network-share upload does not, test the share or transfer timing next. A share can be readable inside the container but still fail to provide reliable filesystem events. In that case, use the documented polling setting or transfer completed files into a local watched directory. Confirm the exact setting and behavior against current official documentation for your installed release.</p>\n<p>If the source file disappears, check the Paperless document list and logs immediately before restoring it. The consumer may have moved it into OCR, parsing, or another worker stage. Look for OCR-language, parser, Redis, and PostgreSQL errors. Install or configure OCR language support only when logs show an OCR-language problem; it will not fix discovery.</p>\n<h2 id=\"apply-the-smallest-fix-and-verify-it-without-duplicates\">Apply the smallest fix and verify it without duplicates</h2>\n<p>Once you prove the failing boundary, change only that boundary. Fix a wrong host path with the correct bind mount. Fix missing container visibility with a mount or path correction. Fix permissions with a narrow ownership or access change. For startup-only share ingestion, choose polling or adjust the transfer process. For parser or OCR errors, use a valid file or add the missing processing dependency.</p>\n<ol><li>Preserve the original test file and any important source files. Search the Paperless document list before retrying a file that disappeared.</li><li>Apply one change. Restart or recreate only the affected service when the setting requires it. Record the host path, container path, service name, container UID and GID, and relevant environment values.</li><li>Put one new, uniquely named, completed test file into the verified host directory. Do not copy the same file repeatedly while an earlier attempt might still process.</li><li>Watch the relevant service logs while the file is handled.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker compose logs -f SERVICE_NAME</code></pre></div>\n<ol start=\"5\"><li>Confirm that the file was handled according to the configured workflow. Confirm that exactly one document appears in the Paperless web interface with the expected filename or content.</li></ol>\n<p>If the test still fails, roll back the last change. Return to the first boundary that remains unproven. A working local test with a failing network-share upload points to the share or transfer timing. A file visible in the container but failing in the worker points to processing or service health. This evidence is safer than repeatedly re-importing files.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Keep the verified host path, container path, mount, container identity, permissions, polling choice, and relevant logs with your deployment notes. If ingestion stops again, start with one new local test file. Prove each boundary before changing configuration.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"why-does-paperless-ngx-consume-files-at-startup-but-ignore-new-ones\">Why does Paperless-ngx consume files at startup but ignore new ones?</h3>\n<p>That pattern separates startup discovery from later filesystem events. If files process after a restart but new files do not, inspect the watched filesystem and consider <code>PAPERLESS_CONSUMER_POLLING</code>, especially for NFS or another network share. Confirm the active environment and release-specific behavior before changing it.</p>\n<h3 id=\"what-permissions-does-the-paperless-ngx-consumer-need\">What permissions does the Paperless-ngx consumer need?</h3>\n<p>The consumer needs to traverse the consume directory and read the document. It may also need directory write access to remove or move a handled file. Check the numeric container identity and host ownership first. If they differ, review <code>USERMAP_UID</code> and <code>USERMAP_GID</code> instead of applying broad recursive changes.</p>\n<h3 id=\"what-does-it-mean-if-the-file-disappears-but-no-document-appears\">What does it mean if the file disappears but no document appears?</h3>\n<p>The file may have moved beyond discovery, so ingestion is not necessarily complete. Check consumer and worker logs, the Paperless document list, and OCR, parsing, Redis, and PostgreSQL errors before retrying. Re-adding it too early can create a duplicate if the original task is still finishing.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://eglug.org/how-to-set-up-paperless-ngx-and-fix-documents-stuck-in-the-consume-folder\" target=\"_blank\" rel=\"noopener noreferrer\">How to Fix Paperless-ngx Consume Folder Issues 2026?</a> (eglug.org)</li><li><a href=\"https://git.labexposed.com/lgcosta/paperless-ngx/src/commit/c4dbd58efd09fecfc1686befc4b7f99fe395f943/docs/troubleshooting.md\" target=\"_blank\" rel=\"noopener noreferrer\">paperless-ngx/docs/troubleshooting.md at c4dbd58efd09fecfc1686befc4b7f99fe395f943 - paperless-ngx - Gitea Labexposed</a> (git.labexposed.com)</li><li><a href=\"https://paperless-ngx.readthedocs.io/en/beta/troubleshooting.html\" target=\"_blank\" rel=\"noopener noreferrer\">&lt;no title&gt; — Paperless-ngx beta documentation</a> (paperless-ngx.readthedocs.io)</li><li><a href=\"https://github.com/paperless-ngx/paperless-ngx/discussions/5891\" target=\"_blank\" rel=\"noopener noreferrer\">inotify not picking up any files in consumption dir anymore · paperless-ngx/paperless-ngx · Discussion #5891 · GitHub</a> (github.com)</li></ul>"
  },
  {
    "id": "art-22",
    "slug": "coolify-server-crash-build",
    "title": "Coolify Server Crash During Build: Diagnose Safely",
    "subtitle": "Diagnose a Coolify server crash during build, separate OOM, Docker, VPS, and provider failures, then recover safely and verify the fix with evidence.",
    "excerpt": "A “Coolify server crash during build” usually means one of five failures. The build failed, a container stopped, Docker failed, the VPS rebooted, or the provider became unreachable. First save the logs and timestamps. Then check access, uptime, RAM, swap, disk space, inodes, CPU, and Docker. Apply only the smallest reversible fix that the evidence supports.",
    "description": "Diagnose a Coolify server crash during build, separate OOM, Docker, VPS, and provider failures, then recover safely and verify the fix with evidence.",
    "keyword": "coolify server crash during build",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Automation & Infrastructure Desk",
      "bio": "Engineering guides focused on reliable self-hosted workflows, reverse proxies, and production diagnostics."
    },
    "date": "2026-11-18",
    "displayDate": "Nov 18, 2026",
    "readingTime": "9 min read",
    "wordCount": 1999,
    "image": "https://tse1.mm.bing.net/th?q=Coolify%20server%20terminal%20beside%20rack&w=948&h=548&c=7",
    "imageAlt": "Coolify server terminal diagnosing build crashes",
    "tags": [
      "Coolify"
    ],
    "toc": [
      {
        "id": "did-coolify-crash-or-did-only-the-build-fail",
        "title": "Did Coolify crash, or did only the build fail?",
        "level": 2
      },
      {
        "id": "before-you-start-preserve-evidence",
        "title": "Before you start: preserve evidence",
        "level": 2
      },
      {
        "id": "match-the-timeline-to-the-failure",
        "title": "Match the timeline to the failure",
        "level": 2
      },
      {
        "id": "memory-and-swap",
        "title": "Memory and swap",
        "level": 3
      },
      {
        "id": "disk-space-and-inodes",
        "title": "Disk space and inodes",
        "level": 3
      },
      {
        "id": "cpu-pressure",
        "title": "CPU pressure",
        "level": 3
      },
      {
        "id": "docker-daemon-failure",
        "title": "Docker daemon failure",
        "level": 3
      },
      {
        "id": "dependency-or-application-failure",
        "title": "Dependency or application failure",
        "level": 3
      },
      {
        "id": "host-network-or-provider-failure",
        "title": "Host, network, or provider failure",
        "level": 3
      },
      {
        "id": "apply-the-smallest-reversible-fix",
        "title": "Apply the smallest reversible fix",
        "level": 2
      },
      {
        "id": "if-memory-is-exhausted",
        "title": "If memory is exhausted",
        "level": 3
      },
      {
        "id": "if-disk-space-or-inodes-are-exhausted",
        "title": "If disk space or inodes are exhausted",
        "level": 3
      },
      {
        "id": "if-cpu-pressure-is-the-problem",
        "title": "If CPU pressure is the problem",
        "level": 3
      },
      {
        "id": "if-docker-failed",
        "title": "If Docker failed",
        "level": 3
      },
      {
        "id": "if-the-source-build-is-too-heavy",
        "title": "If the source build is too heavy",
        "level": 3
      },
      {
        "id": "if-the-vps-is-unreachable-or-keeps-rebooting",
        "title": "If the VPS is unreachable or keeps rebooting",
        "level": 3
      },
      {
        "id": "verify-the-deployment-and-the-host",
        "title": "Verify the deployment and the host",
        "level": 2
      },
      {
        "id": "prevent-another-build-crash",
        "title": "Prevent another build crash",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "should-i-reboot-the-vps-immediately-after-a-coolify-build-crash",
        "title": "Should I reboot the VPS immediately after a Coolify build crash?",
        "level": 3
      },
      {
        "id": "can-adding-swap-stop-a-coolify-server-crash-during-build",
        "title": "Can adding swap stop a Coolify server crash during build?",
        "level": 3
      },
      {
        "id": "is-docker-prune-safe-after-a-failed-build",
        "title": "Is Docker prune safe after a failed build?",
        "level": 3
      },
      {
        "id": "when-should-i-move-coolify-builds-to-github-actions-or-another-builder",
        "title": "When should I move Coolify builds to GitHub Actions or another builder?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Should I reboot the VPS immediately after a Coolify build crash?",
        "answer": "No. Save the evidence first. A reboot can restore access, but it may remove useful runtime context and does not identify the cause. Save Coolify, Docker, kernel, uptime, resource, and provider evidence. Reboot only when the host is unsafe or inaccessible and you have captured everything available through the provider console."
      },
      {
        "question": "Can adding swap stop a Coolify server crash during build?",
        "answer": "Sometimes, when the evidence points to memory pressure. Swap is only a mitigation. It can make a build very slow and cannot fix disk exhaustion, CPU contention, Docker errors, or a provider outage. Confirm the memory evidence first. Then consider swap or more RAM and observe the next controlled build."
      },
      {
        "question": "Is Docker prune safe after a failed build?",
        "answer": "Not automatically. Pruning can remove unused images, stopped containers, or build cache that may explain or help recover the failure. Deleting volumes can destroy application data. Preserve logs, confirm disk or inode exhaustion, and remove only items you have identified as disposable."
      },
      {
        "question": "When should I move Coolify builds to GitHub Actions or another builder?",
        "answer": "Move builds elsewhere when source builds repeatedly consume VPS resources, cause reboots, or compete with production services after the evidence confirms that pattern. Build the image externally, push it to a registry, and configure Coolify to deploy that image. Check the current Coolify and CI documentation for setup and authentication details."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">A “Coolify server crash during build” usually means one of five failures. The build failed, a container stopped, Docker failed, the VPS rebooted, or the provider became unreachable. First save the logs and timestamps. Then check access, uptime, RAM, swap, disk space, inodes, CPU, and Docker. Apply only the smallest reversible fix that the evidence supports.</p>\n<h2 id=\"did-coolify-crash-or-did-only-the-build-fail\">Did Coolify crash, or did only the build fail?</h2>\n<p>First, check what you can still reach. A failed source build can leave SSH and Coolify available. A lost SSH connection or changed uptime points to a host, network, or provider problem. The word “crash” alone is too broad to choose a safe fix.</p>\n<p>Coolify can deploy a pre-built Docker image or build one from source. For a source deployment, Docker Engine builds the image on the server. That work can affect CPU and memory on the host. A pre-built image avoids this workload on the Coolify server.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>What you observe</th><th>Likely fault area</th><th>First safe check</th></tr></thead><tbody><tr><td>Build fails but SSH and Coolify remain available</td><td>Application, dependency, or build-stage error</td><td>Read the complete build log</td></tr><tr><td>Build container stops while the host stays up</td><td>Resource limit or process failure</td><td>Check container and Docker events</td></tr><tr><td>Coolify UI fails but SSH works</td><td>Coolify service, reverse proxy, or network path</td><td>Check local service access</td></tr><tr><td>SSH and UI are lost, then return</td><td>VPS reboot, kernel failure, or provider event</td><td>Compare uptime with provider timestamps</td></tr><tr><td>VPS remains unreachable</td><td>Provider outage, network rule, or host failure</td><td>Use the provider console</td></tr><tr><td>Docker commands fail while Linux responds</td><td>Docker daemon or storage problem</td><td>Check Docker status and journal logs</td></tr></tbody></table></div>\n<p>A Docker exit code does not by itself show an out-of-memory kill. Kernel evidence, a reboot record, or a matching provider event is stronger.</p>\n<h2 id=\"before-you-start-preserve-evidence\">Before you start: preserve evidence</h2>\n<p>Save the build ID, deployment time, visible error, and last useful log lines before restarting Docker, Coolify, or the VPS. A restart can remove runtime context. Cleanup can also erase the image, layer, cache, or stopped container that explains the failure.</p>\n<p>If SSH still works, record the current state. These checks do not change the system. Paths and service names vary by Linux distribution and installation.</p>\n<ol><li>Record the current time, host identity, and uptime.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">date -Is\nhostname\nuptime</code></pre></div>\n<ol start=\"2\"><li>Record memory, swap, disk space, and inode usage.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">free -h\nswapon --show\ndf -h\ndf -ih</code></pre></div>\n<ol start=\"3\"><li>Save recent kernel and system messages. Use sudo if your account requires it.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">sudo journalctl -k --since &quot;2 hours ago&quot; --no-pager\nsudo journalctl --since &quot;2 hours ago&quot; --no-pager</code></pre></div>\n<ol start=\"4\"><li>Capture Docker state and its recent journal. These commands do not change the system.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker info\ndocker ps -a\ndocker system df\nsudo journalctl -u docker --since &quot;2 hours ago&quot; --no-pager</code></pre></div>\n<ol start=\"5\"><li>Copy the Coolify build log, deployment ID, build method, and timestamps. Also save the Dockerfile, build arguments, and recent source or dependency changes.</li></ol>\n<p>Match the build-log timestamp with the kernel, Docker, and system journals. Look for out-of-memory messages, Killed, filesystem write errors, inability to create temporary files, failed image pulls, registry authentication errors, and Docker daemon restarts. Exact wording varies across kernels, Docker Engine versions, and logging setups.</p>\n<p>If SSH is unavailable, use the provider’s web console or serial console when available. Save screenshots and event timestamps before choosing a reboot or recovery action. Check the provider’s current status page and event history. Console features differ by provider, so confirm them in its current documentation.</p>\n<h2 id=\"match-the-timeline-to-the-failure\">Match the timeline to the failure</h2>\n<p>Build a single timeline from the last successful build event, final build-log line, host uptime, and provider events. The build log can end before the kernel or Docker service records the failure.</p>\n<h3 id=\"memory-and-swap\">Memory and swap</h3>\n<p>Low available memory, little or no swap, and a kernel message naming an OOM kill support a memory-exhaustion diagnosis. A process killed during dependency installation or compilation fits this branch. The build log by itself does not establish the cause. Check whether the host recovered without rebooting.</p>\n<h3 id=\"disk-space-and-inodes\">Disk space and inodes</h3>\n<p>df -h reports available bytes. df -ih reports available inodes. Either limit can stop Docker from creating layers, temporary files, sockets, or logs. A full filesystem can also break unrelated Coolify and Docker operations. Check both before deleting anything.</p>\n<h3 id=\"cpu-pressure\">CPU pressure</h3>\n<p>High load, a stalled build, and an otherwise responsive host suggest CPU contention. top or htop can identify active processes. Interpret the load in the context of the machine’s CPU count and other workloads. CPU pressure does not by itself explain why a VPS became unreachable.</p>\n<h3 id=\"docker-daemon-failure\">Docker daemon failure</h3>\n<p>If Linux and SSH work but docker info fails, inspect the Docker journal. Look for daemon exits, storage-driver errors, failed mounts, or an inability to write its data directory. Coolify tells Docker Engine to perform source builds, so a Docker failure can appear in Coolify as a deployment failure.</p>\n<h3 id=\"dependency-or-application-failure\">Dependency or application failure</h3>\n<p>A bad Dockerfile command, missing package, unavailable private repository, registry authentication problem, or failed health check can stop a deployment without harming the host. Keep this branch focused on build and deployment logs until host evidence points elsewhere.</p>\n<h3 id=\"host-network-or-provider-failure\">Host, network, or provider failure</h3>\n<p>A changed uptime value shows that the host rebooted. Provider event records can help distinguish planned work, host maintenance, a network incident, and recovery. If uptime did not change but access is intermittent, inspect firewall and network evidence instead of blaming the build. Coolify’s connection troubleshooting identifies UFW, iptables, and related server rules as possible causes of unstable connections.</p>\n<h2 id=\"apply-the-smallest-reversible-fix\">Apply the smallest reversible fix</h2>\n<p>Choose one branch only after saving evidence and matching the timeline. If the server repeatedly reboots, the filesystem is read-only, or important data is at risk, stop retrying and escalate. Repeated builds can make recovery harder.</p>\n<h3 id=\"if-memory-is-exhausted\">If memory is exhausted</h3>\n<ol><li>Stop only competing workloads that you know are safe to stop. Prevent simultaneous builds.</li><li>If swap is not enabled, consider adding it according to your distribution and provider’s current documentation. Swap can reduce abrupt kills, but it is a mitigation. It does not show that the server has enough capacity. A swap-heavy build can become slow and unhealthy.</li><li>Run one controlled build while watching memory and swap. If the same evidence returns, use the provider’s current resize process to add RAM or move the build elsewhere. Coolify’s guidance recommends more server capacity or offloading builds for this problem.</li></ol>\n<h3 id=\"if-disk-space-or-inodes-are-exhausted\">If disk space or inodes are exhausted</h3>\n<ol><li>Identify large files, logs, images, and caches before deleting anything.</li><li>Confirm that each candidate is not active deployment data, a database file, mounted volume, backup, or useful evidence.</li></ol>\n<p>Do not run a broad Docker prune while investigating. Never delete Docker volumes until backups are verified and the volume is known to be disposable.</p>\n<ol start=\"3\"><li>Remove only identified disposable files through the normal process for the distribution. Then recheck df -h and df -ih.</li></ol>\n<p>If space or inodes return but Docker still fails, stop cleanup and inspect the Docker journal. Do not delete more data.</p>\n<h3 id=\"if-cpu-pressure-is-the-problem\">If CPU pressure is the problem</h3>\n<ol><li>Reduce build concurrency and stop an identified nonessential workload.</li><li>Retry once during a quieter period while watching the host.</li><li>If the build repeatedly monopolizes the machine, move it to a larger server or external builder. Do not mask the pressure with retries.</li></ol>\n<h3 id=\"if-docker-failed\">If Docker failed</h3>\n<ol><li>Preserve the Docker journal and confirm that Linux and the filesystem are stable.</li><li>Restart only the Docker service after considering its effect on running containers.</li><li>Check Docker status and run docker info immediately afterward.</li></ol>\n<p>If Docker does not return cleanly, stop retrying. Inspect storage, mounts, and daemon configuration. A VPS reboot is not a diagnosis.</p>\n<h3 id=\"if-the-source-build-is-too-heavy\">If the source build is too heavy</h3>\n<ol><li>Build the image outside the production VPS, using an external build server or GitHub Actions.</li><li>Push the resulting image to a container registry.</li><li>Configure Coolify to deploy the pre-built image. Verify the registry credentials and image tag before changing production settings.</li></ol>\n<p>Coolify documents external builders and GitHub Actions as ways to reduce build load on the server.</p>\n<h3 id=\"if-the-vps-is-unreachable-or-keeps-rebooting\">If the VPS is unreachable or keeps rebooting</h3>\n<p>Use the provider console or serial console, when available, to preserve logs and check the last uptime and resource evidence. Check the provider’s current event history and status page. If the console also fails, or the VPS reboots without a clear guest-side cause, stop rebuild attempts and escalate to the provider.</p>\n<h2 id=\"verify-the-deployment-and-the-host\">Verify the deployment and the host</h2>\n<p>A green Coolify message is not enough. Confirm that the deployment works. Then confirm that the host stays stable after the build workload ends.</p>\n<ol><li>Confirm that Coolify reports a completed build. Save the successful deployment ID and timestamp.</li><li>Confirm that Docker shows the expected container running. Inspect its logs and health status through Coolify or Docker. A running container can still serve a broken application.</li><li>Test the application through its normal domain or endpoint. Include the reverse proxy, TLS, background workers, and required dependencies.</li><li>Recheck uptime, free -h, swapon --show, df -h, and df -ih. Look for stable uptime, remaining disk and inode headroom, and no new kernel or Docker errors.</li><li>If the same evidence returns, stop changing variables. Record the new timestamps instead of starting another blind retry.</li></ol>\n<p>The fix worked only when the intended deployment responds and the host stays reachable and stable after the build.</p>\n<h2 id=\"prevent-another-build-crash\">Prevent another build crash</h2>\n<p>For recurring failures, reduce parallel builds and use a smaller build context with .dockerignore. Keep source builds off a production VPS when they repeatedly consume its resources. External CI or a dedicated builder can build the image before Coolify deploys it. Coolify documents external builds and larger server resources as ways to reduce build load.</p>\n<p>Monitor host reachability, memory, disk bytes, inodes, Docker service state, and reboot events. Treat swap activity as a warning signal, not proof of a healthy system. The host can stay up while performance degrades.</p>\n<p>When escalating, provide the deployment ID, exact timestamps and timezone, build method, relevant Coolify and Docker logs, kernel messages, uptime before and after, resource readings, and provider event details. Remove secrets and private tokens before sharing logs. Contact the hosting provider for unexplained reboots, console or storage failures, and matching provider incidents. Contact Coolify through its current support or community channels for deployment-specific issues.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Save the timeline first. Then make one reversible change that matches the evidence. If the VPS keeps rebooting, stays unreachable through the provider console, or shows storage or hardware errors, stop rebuilding and escalate with the collected logs and timestamps.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"should-i-reboot-the-vps-immediately-after-a-coolify-build-crash\">Should I reboot the VPS immediately after a Coolify build crash?</h3>\n<p>No. Save the evidence first. A reboot can restore access, but it may remove useful runtime context and does not identify the cause. Save Coolify, Docker, kernel, uptime, resource, and provider evidence. Reboot only when the host is unsafe or inaccessible and you have captured everything available through the provider console.</p>\n<h3 id=\"can-adding-swap-stop-a-coolify-server-crash-during-build\">Can adding swap stop a Coolify server crash during build?</h3>\n<p>Sometimes, when the evidence points to memory pressure. Swap is only a mitigation. It can make a build very slow and cannot fix disk exhaustion, CPU contention, Docker errors, or a provider outage. Confirm the memory evidence first. Then consider swap or more RAM and observe the next controlled build.</p>\n<h3 id=\"is-docker-prune-safe-after-a-failed-build\">Is Docker prune safe after a failed build?</h3>\n<p>Not automatically. Pruning can remove unused images, stopped containers, or build cache that may explain or help recover the failure. Deleting volumes can destroy application data. Preserve logs, confirm disk or inode exhaustion, and remove only items you have identified as disposable.</p>\n<h3 id=\"when-should-i-move-coolify-builds-to-github-actions-or-another-builder\">When should I move Coolify builds to GitHub Actions or another builder?</h3>\n<p>Move builds elsewhere when source builds repeatedly consume VPS resources, cause reboots, or compete with production services after the evidence confirms that pattern. Build the image externally, push it to a registry, and configure Coolify to deploy that image. Check the current Coolify and CI documentation for setup and authentication details.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://coolify.io/docs/troubleshoot/server/crash-during-build\" target=\"_blank\" rel=\"noopener noreferrer\">Server Crash During Build | Coolify Docs</a> (coolify.io)</li><li><a href=\"https://github.com/coollabsio/coolify/discussions/2754\" target=\"_blank\" rel=\"noopener noreferrer\">Deploy crashes VPS · coollabsio/coolify · Discussion #2754 · GitHub</a> (github.com)</li><li><a href=\"https://coolify.io/docs/troubleshoot/server/connection-issues\" target=\"_blank\" rel=\"noopener noreferrer\">Connection Unstable | Coolify Docs</a> (coolify.io)</li></ul>"
  },
  {
    "id": "art-23",
    "slug": "n8n-ollama-local-ai-workflow",
    "title": "n8n Ollama Local AI: Verify Private Document Triage",
    "subtitle": "Build an n8n Ollama local AI workflow for private document triage, with Docker networking, schema-checked JSON, visible failures, and security checks.",
    "excerpt": "An n8n Ollama local AI workflow sends document text from an n8n trigger to a model that runs through Ollama. It checks the response, then routes the result. The document does not need to reach a hosted AI API. This guide covers private document triage, networking, output checks, failure handling, and privacy limits. “Local” means inference runs on infrastructure you control. It does not automatically protect n8n execution data, logs, backups, open ports, or connected services.",
    "description": "Build an n8n Ollama local AI workflow for private document triage, with Docker networking, schema-checked JSON, visible failures, and security checks.",
    "keyword": "n8n ollama local ai workflow",
    "category": "artificial-intelligence",
    "categoryLabel": "Artificial Intelligence",
    "author": {
      "name": "Think Tech Editorial",
      "role": "AI & Local Compute Desk",
      "bio": "Practical guides on running local language models, GPU sizing, and private AI workflows."
    },
    "date": "2026-12-06",
    "displayDate": "Dec 6, 2026",
    "readingTime": "9 min read",
    "wordCount": 2068,
    "image": "https://tse1.mm.bing.net/th?q=local%20AI%20workstation%20running%20n8n&w=948&h=548&c=7",
    "imageAlt": "Local AI workstation running private document triage with n8n and Ollama",
    "tags": [
      "n8n",
      "Docker"
    ],
    "toc": [
      {
        "id": "what-you-ll-build-and-when-it-helps",
        "title": "What you’ll build—and when it helps",
        "level": 2
      },
      {
        "id": "prerequisites-runtime-hardware-model-and-n8n",
        "title": "Prerequisites: runtime, hardware, model, and n8n",
        "level": 2
      },
      {
        "id": "choose-the-n8n-integration-for-the-job",
        "title": "Choose the n8n integration for the job",
        "level": 2
      },
      {
        "id": "install-ollama-and-connect-it-to-n8n",
        "title": "Install Ollama and connect it to n8n",
        "level": 2
      },
      {
        "id": "build-the-document-triage-workflow",
        "title": "Build the document-triage workflow",
        "level": 2
      },
      {
        "id": "troubleshoot-the-first-failing-boundary",
        "title": "Troubleshoot the first failing boundary",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "can-i-use-ollama-with-n8n-when-n8n-runs-in-docker",
        "title": "Can I use Ollama with n8n when n8n runs in Docker?",
        "level": 3
      },
      {
        "id": "does-a-local-n8n-ollama-workflow-guarantee-privacy",
        "title": "Does a local n8n Ollama workflow guarantee privacy?",
        "level": 3
      },
      {
        "id": "should-i-use-an-ai-agent-or-a-basic-llm-chain-for-document-triage",
        "title": "Should I use an AI Agent or a Basic LLM Chain for document triage?",
        "level": 3
      }
    ],
    "faqs": [
      {
        "question": "Can I use Ollama with n8n when n8n runs in Docker?",
        "answer": "Yes. The address depends on where Ollama runs. For two Compose services, use the Ollama service name. For Ollama on the host, configure the Docker host gateway required by your operating system. Do not use localhost casually: inside the n8n container, it points back to n8n itself."
      },
      {
        "question": "Does a local n8n Ollama workflow guarantee privacy?",
        "answer": "No. It can keep inference on infrastructure you control, but execution history, logs, proxies, databases, OCR tools, notifications, backups, and open ports may still reveal data. Inspect those paths. Restrict unnecessary retention and network access."
      },
      {
        "question": "Should I use an AI Agent or a Basic LLM Chain for document triage?",
        "answer": "Start with a Basic LLM Chain or chat-model step for fixed classification. It is easier to validate and troubleshoot. Use an AI Agent only when the workflow needs tool selection or multi-step decisions. Check the agent’s output before taking side effects."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">An n8n Ollama local AI workflow sends document text from an n8n trigger to a model that runs through Ollama. It checks the response, then routes the result. The document does not need to reach a hosted AI API. This guide covers private document triage, networking, output checks, failure handling, and privacy limits. “Local” means inference runs on infrastructure you control. It does not automatically protect n8n execution data, logs, backups, open ports, or connected services.</p>\n<h2 id=\"what-you-ll-build-and-when-it-helps\">What you’ll build—and when it helps</h2>\n<p>You’ll build a workflow that extracts document text, prepares a prompt, calls Ollama, checks the result, and sends it to the right route. This works well for narrow tasks such as invoice, support-request, and contract-notice triage.</p>\n<p>The workflow follows this path:</p>\n<p>Trigger or document extractor → prompt preparation → Ollama chat or language-model node → structured-output parsing → field validation → success or review route → database, ticket, email, or queue.</p>\n<p>The model can return fields such as category, priority, summary, needs_human_review, and reason. n8n can then route the item from checked fields instead of interpreting free-form model text later.</p>\n<p>Use this setup when a local model can handle the task and the document should stay on a workstation, server, or private network. A smaller model can suit classification when privacy, offline operation, or local cost control matter more than maximum reasoning quality. Local inference does not equal a hosted model. Test the selected model with representative documents first.</p>\n<p>Privacy ends at the edges of your deployment. n8n may store prompts and outputs in execution history. OCR, email, proxy, database, notification, backup, and other connected services may also see the data. A successful local response proves only that inference worked.</p>\n<p>Protect both services. Bind or firewall Ollama so the public internet cannot reach it. Require authentication at any proxy, restrict n8n access, and choose an execution-data retention period. Keep credentials out of prompts. Send only a trimmed excerpt when that is enough.</p>\n<h2 id=\"prerequisites-runtime-hardware-model-and-n8n\">Prerequisites: runtime, hardware, model, and n8n</h2>\n<p>Before you build, confirm that your runtime, hardware, model, document source, and n8n permissions are ready. The model must fit the task and the available memory. Your network setup also depends on whether n8n and Ollama share a host, container network, or private machine.</p>\n<p>Check these items:</p>\n<ul><li>A supported operating system for n8n and Ollama, with current installation instructions from the official project documentation.</li><li>n8n permission to create credentials and workflows.</li><li>Ollama installed and running, with enough disk space and memory for the selected model.</li><li>A model whose license, context support, structured-output behavior, and hardware requirements fit the task. Check the current Ollama library and model documentation. Do not treat older model names or hardware claims as universal.</li><li>A document source, such as a webhook, email trigger, file trigger, or document-extraction step.</li><li>Docker and Docker Compose only if you plan to run n8n, Ollama, or both in containers.</li></ul>\n<p>GPU acceleration is optional. A CPU-only machine can run a small model, but inference may be slower. Plan shorter prompts, lower concurrency, and a timeout that fits the hardware. A larger model may need more memory and more time for its first response while its weights load.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Setup</th><th>Ollama address from n8n</th><th>Main trade-off</th></tr></thead><tbody><tr><td>n8n and Ollama on the host</td><td>http://127.0.0.1:11434</td><td>Simplest local test</td></tr><tr><td>n8n in Docker, Ollama on the host</td><td>A correctly configured host-gateway address</td><td>Requires host access configuration</td></tr><tr><td>Both in Docker Compose</td><td>The Ollama service name and port</td><td>Shared network is predictable</td></tr><tr><td>Separate machines</td><td>The Ollama machine’s private IP or protected DNS name</td><td>Firewall and authentication matter</td></tr></tbody></table></div>\n<p>A container’s localhost points to that container. Therefore, localhost inside n8n does not point to the host running Ollama. Docker Desktop may provide a host-gateway name. On Linux, Docker host-gateway configuration may be needed. The exact setting depends on the operating system and Compose setup, so check current Docker documentation.</p>\n<h2 id=\"choose-the-n8n-integration-for-the-job\">Choose the n8n integration for the job</h2>\n<p>Choose the integration that matches the job and your installed n8n version. Node names, credential options, and Ollama support can change. Check the current official n8n and Ollama documentation before production use.</p>\n<ul><li><strong>Chat:</strong> Use an Ollama chat-model connection for a conversational prompt and response.</li><li><strong>One controlled prompt:</strong> Use a Basic LLM Chain for fixed document classification.</li><li><strong>Structured output:</strong> Use a Structured Output Parser when the selected chain supports it. Then check types, required fields, and allowed values. Parsing does not remove the need for a failure route.</li><li><strong>Embeddings:</strong> Use embeddings for vector search and retrieval. They cannot replace classification by themselves.</li><li><strong>Agents:</strong> Use an AI Agent when the model needs to choose tools or make multi-step decisions. Agents add moving parts, so check their final output before side effects.</li></ul>\n<p>For fixed document triage, start with a chat-model step or Basic LLM Chain. It is easier to inspect than an agent. It also makes the input, output schema, and failure path clear.</p>\n<h2 id=\"install-ollama-and-connect-it-to-n8n\">Install Ollama and connect it to n8n</h2>\n<p>Install and verify Ollama before adding document parsing. This separates service and network problems from workflow problems. First confirm the API, model, direct inference, and n8n connection. Then build the document workflow.</p>\n<ol><li>Install Ollama using the current official instructions for your operating system. Confirm that its service is running.</li><li>Check that the local API responds.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux or macOS shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">curl http://127.0.0.1:11434/api/tags</code></pre></div>\n<p>A response listing models means the API answered. A refusal may mean Ollama is stopped, listening elsewhere, blocked by a firewall, or using the wrong URL. This is not yet a model-selection problem.</p>\n<ol start=\"3\"><li>Download a model that fits available memory and supports the task. Follow the model’s current Ollama instructions.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">ollama pull &lt;model-name&gt;\nollama list</code></pre></div>\n<p>Replace &lt;model-name&gt; with the exact identifier you selected. Confirm that it appears in ollama list.</p>\n<ol start=\"4\"><li>Make one direct inference request.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">ollama run &lt;model-name&gt;</code></pre></div>\n<p>Enter a short test sentence and confirm that a response arrives. The first request may take longer while the model loads. That differs from a missing-model error.</p>\n<ol start=\"5\"><li>Configure n8n to use the endpoint from its actual runtime. Use http://127.0.0.1:11434 when n8n runs directly on the same host. Use the Ollama Compose service name when both services share a Docker network. If n8n runs in Docker and Ollama runs on the host, configure the host gateway required by your operating system and Docker setup.</li><li>Create the current Ollama credential in n8n, if your version provides one. Otherwise, use an HTTP Request node with the Ollama base URL. Select the exact identifier shown by ollama list.</li><li>Run a minimal n8n test with one short prompt. A refused connection points to reachability. An unavailable-model error points to the model name or Ollama installation. Fix that distinction before adding extraction.</li></ol>\n<p>The checkpoint is a successful short response from n8n, not merely a green node. Inspect the output and confirm that the request reached the intended Ollama service.</p>\n<h2 id=\"build-the-document-triage-workflow\">Build the document-triage workflow</h2>\n<p>Build the workflow in checkpoints. First prove that one short item can reach Ollama and return valid data. Then add document extraction, routing, long-input handling, deliberate failures, and privacy checks.</p>\n<ol><li>Add a trigger and provide one test item with a text field. Keep the first document short enough to fit comfortably within the selected model’s context.</li><li>Add a Set or Edit Fields node that creates the prompt. Tell the model to classify only the supplied text, return no Markdown, and use the exact JSON keys you expect. List allowed category and priority values. State what to do when the text lacks enough evidence.</li><li>Add the Ollama chat-model or language-model node supported by your n8n version. Choose the exact model identifier from ollama list. Use low or zero temperature when repeatability matters. Set a timeout that fits the hardware.</li><li>Add a Structured Output Parser if the selected chain supports it. Otherwise, parse the returned text in a Code or validation step. Require fields such as category, priority, summary, needs_human_review, and reason. Check required fields, types, and allowed values. Reject malformed JSON and extra text before any later side-effecting node.</li><li>Add an IF or Switch node. Send valid records to a database, queue, or notification. Send parse failures, missing fields, model errors, and timeouts to a visible review branch. Record the original item, error details, and a safe status there.</li><li>Run the workflow with ordinary text. The expected result is a parsed object with the required fields, followed by the intended route. Inspect the object and execution path. Do not treat a green node as proof of correctness.</li><li>Run the workflow with a long document. If it approaches the context limit, trim, chunk, or summarize it before classification. Large prompts compete with context and local memory. Reducing the input may help more than changing an n8n setting.</li><li>Test failures deliberately: stop Ollama, use a wrong model name, force a short timeout, and provide text that does not support a confident category. Each case should reach an observable error or human-review branch. Avoid blind retries around database writes, notifications, or other actions that could create duplicates.</li><li>Inspect n8n execution data, container logs, Ollama logs, proxy access logs, outbound firewall rules, and OCR or notification nodes. Confirm that no fallback credential sends the document to a hosted model.</li></ol>\n<p>The workflow is complete when a normal item produces schema-checked JSON and reaches its destination. Unavailable-model, timeout, context, and malformed-output tests must reach controlled failure handling.</p>\n<h2 id=\"troubleshoot-the-first-failing-boundary\">Troubleshoot the first failing boundary</h2>\n<p>Test one boundary at a time. Start with the Ollama API, then test the same URL from the n8n runtime, the model identifier, and the response parser. This keeps network, model, and JSON problems separate.</p>\n<ul><li>A connection refusal or timeout usually points to the address, listener, firewall, container route, or service state. From Docker, localhost means the n8n container. Use the Ollama Compose service name on a shared network, or configure the correct host gateway for a host installation.</li><li>A missing-model error means the identifier in n8n does not match an installed model. Compare it with ollama list; similar tags are not automatically interchangeable.</li><li>A slow first request may reflect model loading. Use a realistic timeout and controlled failure or retry policy. Avoid retries around non-idempotent side effects.</li><li>A context error may mean that the document, prompt, output allowance, or model context setting is too large. Trim, chunk, or summarize the input. Check the model’s current context support.</li><li>JSON parsing failures can result from Markdown fences, commentary, truncated output, or invalid enum values. Tighten the prompt, use structured-output support where available, validate the raw response, and route failures for review. The exact message varies by n8n node and model.</li><li>Slow CPU inference on a VPS may be a capacity constraint, not an n8n defect. Reduce model size and concurrency, shorten inputs, or move inference to a suitable private machine.</li></ul>\n<p>When privacy or offline operation matters most, choose a smaller local model for a narrow task. Choose a hosted model when your hardware cannot provide the needed capabilities and your data policy allows external processing. A hybrid n8n workflow can keep the original document under your control, classify or redact it locally, and send only approved fields to a hosted model.</p>\n<p>Check current official n8n, Ollama, Docker, operating-system, and model documentation before changing production settings, prices, model availability, supported nodes, or security configuration.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Start with a direct Ollama API check. Then make n8n reach that endpoint from its actual runtime. After a short prompt works, add schema validation and a visible review route. Do this before connecting sensitive documents or irreversible actions. This order separates network, model, workflow, and privacy problems.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"can-i-use-ollama-with-n8n-when-n8n-runs-in-docker\">Can I use Ollama with n8n when n8n runs in Docker?</h3>\n<p>Yes. The address depends on where Ollama runs. For two Compose services, use the Ollama service name. For Ollama on the host, configure the Docker host gateway required by your operating system. Do not use <code>localhost</code> casually: inside the n8n container, it points back to n8n itself.</p>\n<h3 id=\"does-a-local-n8n-ollama-workflow-guarantee-privacy\">Does a local n8n Ollama workflow guarantee privacy?</h3>\n<p>No. It can keep inference on infrastructure you control, but execution history, logs, proxies, databases, OCR tools, notifications, backups, and open ports may still reveal data. Inspect those paths. Restrict unnecessary retention and network access.</p>\n<h3 id=\"should-i-use-an-ai-agent-or-a-basic-llm-chain-for-document-triage\">Should I use an AI Agent or a Basic LLM Chain for document triage?</h3>\n<p>Start with a Basic LLM Chain or chat-model step for fixed classification. It is easier to validate and troubleshoot. Use an AI Agent only when the workflow needs tool selection or multi-step decisions. Check the agent’s output before taking side effects.</p>"
  },
  {
    "id": "art-24",
    "slug": "n8n-pdf-invoice-extraction",
    "title": "n8n PDF Invoice Extraction: Build Validated JSON Automation",
    "subtitle": "Build n8n PDF invoice extraction with OCR, structured JSON, validation, duplicate checks, and human review before sending approved data to your systems.",
    "excerpt": "To extract PDF invoice data in n8n, first receive and preserve the file. Then extract text or use OCR, map the result to a fixed JSON schema, validate it, check for duplicates, and send approved records to your business system. This method supports searchable PDFs, scans, rotated pages, tables, varied layouts, and human review. An AI response is not proof that an invoice is correct or unique.",
    "description": "Build n8n PDF invoice extraction with OCR, structured JSON, validation, duplicate checks, and human review before sending approved data to your systems.",
    "keyword": "n8n extract pdf invoice data automation",
    "category": "artificial-intelligence",
    "categoryLabel": "Artificial Intelligence",
    "author": {
      "name": "Think Tech Editorial",
      "role": "AI & Local Compute Desk",
      "bio": "Practical guides on running local language models, GPU sizing, and private AI workflows."
    },
    "date": "2026-12-05",
    "displayDate": "Dec 5, 2026",
    "readingTime": "9 min read",
    "wordCount": 1962,
    "image": "https://tse1.mm.bing.net/th?q=scanned%20invoice%20beside%20laptop&w=948&h=548&c=7",
    "imageAlt": "Scanned PDF invoice beside laptop running validated JSON extraction automation",
    "tags": [
      "n8n"
    ],
    "toc": [
      {
        "id": "before-you-start",
        "title": "Before you start",
        "level": 2
      },
      {
        "id": "what-the-workflow-should-trust-and-what-it-should-not",
        "title": "What the workflow should trust—and what it should not",
        "level": 2
      },
      {
        "id": "choose-the-right-extraction-path",
        "title": "Choose the right extraction path",
        "level": 2
      },
      {
        "id": "build-the-n8n-workflow-and-json-result",
        "title": "Build the n8n workflow and JSON result",
        "level": 2
      },
      {
        "id": "validate-totals-duplicates-and-exceptions",
        "title": "Validate totals, duplicates, and exceptions",
        "level": 2
      },
      {
        "id": "deliver-approved-records-and-verify-the-workflow",
        "title": "Deliver approved records and verify the workflow",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "can-n8n-extract-data-directly-from-a-scanned-pdf-invoice",
        "title": "Can n8n extract data directly from a scanned PDF invoice?",
        "level": 3
      },
      {
        "id": "should-i-use-an-llm-or-ocr-for-invoice-extraction",
        "title": "Should I use an LLM or OCR for invoice extraction?",
        "level": 3
      },
      {
        "id": "how-do-i-stop-n8n-retries-from-creating-duplicate-invoices",
        "title": "How do I stop n8n retries from creating duplicate invoices?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Can n8n extract data directly from a scanned PDF invoice?",
        "answer": "Yes. A native PDF text node may return little or no text from a scan. Detect that result, then send the binary PDF to an appropriate extraction service before structured extraction. Keep the original file and recovered text together so a reviewer can investigate errors."
      },
      {
        "question": "Should I use an LLM or OCR for invoice extraction?",
        "answer": "Use OCR to recover text from image-only pages. Use an LLM to map that recovered content into your JSON schema. For difficult tables and varied layouts, document AI may provide more useful structure. Validate required fields, totals, confidence, and duplicates before delivery."
      },
      {
        "question": "How do I stop n8n retries from creating duplicate invoices?",
        "answer": "Create an idempotency key from normalized supplier identity, invoice number, currency, and total. Enforce uniqueness in a database and keep a file hash as a second signal. On a repeated webhook or retry, update or skip the existing record instead of inserting another payable."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">To extract PDF invoice data in n8n, first receive and preserve the file. Then extract text or use OCR, map the result to a fixed JSON schema, validate it, check for duplicates, and send approved records to your business system. This method supports searchable PDFs, scans, rotated pages, tables, varied layouts, and human review. An AI response is not proof that an invoice is correct or unique.</p>\n<h2 id=\"before-you-start\">Before you start</h2>\n<p>Prepare access to the intake source, an OCR or document-AI provider if needed, and the destination system. Decide where to retain original PDFs and raw extraction results. Also decide who reviews exceptions and which fields accounting requires.</p>\n<p>A workflow can receive files from an Email Trigger, Webhook, Google Drive Trigger, Microsoft 365, or an S3-compatible storage event. Some n8n examples use Google Drive, Extract from File (PDF), Information Extractor, a Google Gemini chat model, batch processing, and Google Sheets. Another processes PDF attachments from incoming email and saves structured results to Google Sheets. Treat these as patterns. Before production, check each current node&#x27;s input format, binary behavior, limits, credentials, and privacy terms in its official documentation.</p>\n<p>Use n8n credentials instead of hard-coded tokens. Check the current retention, region, training-use, deletion, pricing, and API-limit terms for each external OCR or AI service. For self-hosted n8n, include the database and encryption key in your backup and recovery plan.</p>\n<h2 id=\"what-the-workflow-should-trust-and-what-it-should-not\">What the workflow should trust—and what it should not</h2>\n<p>Separate invoice reading from invoice approval. The PDF is the source document. Extracted text is evidence. Normalized JSON is a working record. Validation decides whether the record can continue.</p>\n<p>The simplest end-to-end flow is:</p>\n<ul><li>Receive the PDF and record its file name, source, received time, and a hash when your storage system supports one.</li><li>Preserve the original binary.</li><li>Check whether the PDF contains usable text. If not, route it to an appropriate extraction service.</li><li>Convert the extracted content into a predictable invoice JSON object.</li><li>Normalize dates, currency codes, decimal values, supplier names, and line items.</li><li>Validate required fields, arithmetic totals, confidence, and duplicate keys.</li><li>Send uncertain or invalid records to human review.</li><li>Write approved data to the destination system and archive the original PDF with its raw extraction.</li></ul>\n<p>Do not trust an LLM&#x27;s guess when an invoice number is missing. Pause the record or send it to review when that number is missing or has low confidence. Keep raw extraction beside the normalized fields. This lets a reviewer distinguish an unreadable PDF, an OCR error, and a mapping problem. Logging only the final JSON removes that evidence.</p>\n<h2 id=\"choose-the-right-extraction-path\">Choose the right extraction path</h2>\n<p>Use native PDF text extraction for digital invoices. Use OCR for image-only scans and document AI for difficult layouts. An LLM is mainly useful for mapping recovered content into your schema. A staged path is safer than sending every PDF directly to a model.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Method</th><th>Best fit</th><th>Main weakness</th><th>Typical role</th></tr></thead><tbody><tr><td>Native PDF text</td><td>Searchable, upright digital PDFs</td><td>Fails on image-only pages and may scramble columns</td><td>First extraction attempt</td></tr><tr><td>OCR</td><td>Scans, photos, rotated pages</td><td>Character and reading-order errors</td><td>Text recovery</td></tr><tr><td>Document AI</td><td>Tables, forms, varied layouts</td><td>Provider cost, setup, and retention concerns</td><td>Layout-aware extraction</td></tr><tr><td>LLM</td><td>Inconsistent wording and field mapping</td><td>Hallucinated or misread values</td><td>Structured interpretation</td></tr></tbody></table></div>\n<p>After native extraction, add an IF check. If the result is blank, unusually short, or missing expected invoice terms, branch to the appropriate extraction service instead of passing empty content downstream. For rotated pages, use orientation correction. For tables, prefer a service that returns cells, rows, or bounding boxes when line-item accuracy matters. Plain text can lose column boundaries.</p>\n<p>An LLM helps when labels vary, such as Invoice date, Bill date, and Date of issue. Give it a strict schema and tell it to return null rather than inventing a value. Document AI helps when you need table structure or coordinates across many supplier layouts. None of these methods proves that the invoice is valid, payable, or unique.</p>\n<figure class=\"article-inline-figure\"><img src=\"https://tse1.mm.bing.net/th?q=PDF%20invoice%20scanned%20document%20OCR&amp;w=624&amp;h=352&amp;c=7\" alt=\"A scanned PDF invoice is shown as a document prepared for optical character recognition.\" width=\"624\" height=\"352\" loading=\"lazy\" referrerpolicy=\"no-referrer\"><figcaption>A scanned PDF invoice is shown as a document prepared for optical character recognition.</figcaption></figure>\n<h2 id=\"build-the-n8n-workflow-and-json-result\">Build the n8n workflow and JSON result</h2>\n<p>Use one workflow item per PDF. For an email attachment, filter for MIME type application/pdf. For Google Drive or Microsoft 365, download the file before extraction. Keep the binary property named invoice_pdf. Do not convert it to base64 unless the next provider specifically requires it.</p>\n<ol><li>Add the intake trigger. Confirm that each item contains binary.invoice_pdf and file metadata. The expected result is one workflow item per PDF.</li><li>Add native PDF extraction or a suitable extraction node. Store returned text in raw_text while retaining the original binary.</li><li>Add an IF node that checks text quality. Route blank, very short, or failed results to a permitted retry or review.</li><li>Add an Information Extractor, structured-output model, or Code node. Map available evidence into the invoice schema.</li><li>Add a Code or Edit Fields node. Normalize values and attach source evidence.</li></ol>\n<p>Use one stable shape even when a value is unavailable:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Invoice JSON</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-json\">{\n  &quot;supplier&quot;: {\n    &quot;name&quot;: &quot;Example Supplies Ltd&quot;,\n    &quot;tax_id&quot;: null,\n    &quot;address&quot;: null\n  },\n  &quot;invoice_number&quot;: &quot;INV-1042&quot;,\n  &quot;invoice_date&quot;: &quot;2026-11-30&quot;,\n  &quot;due_date&quot;: &quot;2026-12-30&quot;,\n  &quot;currency&quot;: &quot;USD&quot;,\n  &quot;subtotal&quot;: 1250.00,\n  &quot;tax&quot;: 250.00,\n  &quot;total&quot;: 1500.00,\n  &quot;line_items&quot;: [\n    {\n      &quot;description&quot;: &quot;Consulting service&quot;,\n      &quot;quantity&quot;: 10,\n      &quot;unit_price&quot;: 125.00,\n      &quot;tax_rate&quot;: 20,\n      &quot;line_total&quot;: 1250.00\n    }\n  ],\n  &quot;confidence&quot;: {\n    &quot;overall&quot;: 0.91,\n    &quot;invoice_number&quot;: 0.98,\n    &quot;total&quot;: 0.96\n  },\n  &quot;source_evidence&quot;: {\n    &quot;invoice_number&quot;: &quot;Invoice No: INV-1042&quot;,\n    &quot;total&quot;: &quot;Total USD 1,500.00&quot;\n  },\n  &quot;source_file&quot;: {\n    &quot;name&quot;: &quot;invoice-1042.pdf&quot;,\n    &quot;mime_type&quot;: &quot;application/pdf&quot;\n  },\n  &quot;raw_text&quot;: &quot;...&quot;\n}</code></pre></div>\n<p>Use YYYY-MM-DD dates, uppercase three-letter currency codes where the source supports them, and numeric values instead of formatted strings. Convert decimal commas carefully: 1.250,00 and 1,250.00 do not mean the same thing in every locale. Preserve the printed value in source_evidence when conversion could be ambiguous.</p>\n<p>Ask the extractor for null when a field is missing, an empty array when line items are absent, and no extra keys. Use deterministic cleanup in a Code node. Do not calculate a missing total from partial evidence unless your accounting rules explicitly allow it.</p>\n<h2 id=\"validate-totals-duplicates-and-exceptions\">Validate totals, duplicates, and exceptions</h2>\n<p>Validate records after extraction and before delivery. Check required fields, formats, arithmetic, duplicate keys, and confidence before writing to accounting or payment systems. A passing arithmetic check is a control, not proof that the invoice is correct.</p>\n<p>Useful checks include:</p>\n<ul><li>supplier.name, invoice_number, invoice_date, currency, and total are present.</li><li>Dates parse correctly and follow the chosen format.</li><li>Currency is allowed by your business process.</li><li>Monetary values are numeric and not negative unless credit notes are supported.</li><li>total is close enough to subtotal + tax under your documented rounding rule.</li><li>Each required line item has a description, quantity, unit price, and line total.</li><li>Required-field confidence meets your review threshold.</li></ul>\n<p>Do not assume that subtotal plus tax always equals total. Discounts, shipping, credits, withholding, multiple tax rates, and rounding can explain a difference. Store a validation_errors array instead of silently changing a value.</p>\n<p>For duplicate detection, calculate a stable key from normalized supplier identity, invoice number, currency, and total. A file hash helps too, but it will not catch the same invoice downloaded again with a different file name. Store the key in a database with a unique constraint, or query the destination before insertion. Make the final write idempotent. A repeated webhook or retry should update or skip the existing record, not create another payable.</p>\n<p>A PDF can contain several invoices. Detect page ranges or invoice-number changes before extraction, or use a service that returns multiple documents. Split the binary into one item per invoice when possible. If the pages cannot be separated reliably, send the whole file to review instead of attaching one total to several records.</p>\n<p>Use retries only for transient provider errors, such as timeouts or rate limits. Follow the provider&#x27;s current retry guidance. Do not retry validation failures. Route these cases to review:</p>\n<ul><li>missing invoice number or supplier;</li><li>unreadable or password-protected PDF;</li><li>conflicting totals or dates;</li><li>low confidence on a required field;</li><li>duplicate key found;</li><li>multiple invoices detected but not separated;</li><li>extraction or model failure after permitted retries.</li></ul>\n<p>The review branch can create an approval task, send a restricted email containing a review link, or write a row to a queue. Let the reviewer edit normalized fields while preserving the original extraction and recording who approved the change.</p>\n<figure class=\"article-inline-figure\"><img src=\"https://tse1.mm.bing.net/th?q=PDF%20invoice%20validation%20on%20laptop&amp;w=624&amp;h=352&amp;c=7\" alt=\"A PDF invoice is displayed on a laptop during data validation.\" width=\"624\" height=\"352\" loading=\"lazy\" referrerpolicy=\"no-referrer\"><figcaption>A PDF invoice is displayed on a laptop during data validation.</figcaption></figure>\n<h2 id=\"deliver-approved-records-and-verify-the-workflow\">Deliver approved records and verify the workflow</h2>\n<p>Connect the approved branch only after validation and duplicate checks. Google Sheets suits a queue or audit view. PostgreSQL or MySQL provides a stronger base for unique constraints, status changes, and idempotent upserts. Accounting connectors such as QuickBooks or Xero need provider-specific field mapping and current API permissions. Check their official documentation before enabling writes.</p>\n<ol><li>Store the original PDF in controlled Google Drive, S3-compatible storage, or Microsoft 365 storage. Save its object key instead of copying the document into every system.</li><li>Insert or upsert the validated JSON into a database with status approved or ready_for_posting.</li><li>Send only the fields required by the accounting system, including the stored source reference and duplicate key.</li><li>Record the destination response, n8n execution ID, and final status in an audit table.</li><li>Notify accounts payable or start an approval workflow when the amount, supplier, or policy requires human authorization.</li></ol>\n<p>Test with all of these: a searchable text PDF, a scanned invoice, a rotated scan, a two-page invoice with a table, a credit note, a missing-field invoice, a duplicate file, a password-protected PDF, and a document containing multiple invoices. Include a supplier layout that was not used while designing the prompt. Each test should produce a correct validated record or a clear review status. It should never produce a plausible record with hidden uncertainty.</p>\n<p>Monitor received, extracted, reviewed, approved, rejected, duplicated, and failed documents. Log provider, operation, duration, status, and error category. Keep full invoice text and personal data out of ordinary logs. Restrict access to raw files and extracted text. When a prompt, provider, or node version changes, rerun the test set. Stop the rollout if required fields, totals, or duplicate handling regress.</p>\n<p>For self-hosted n8n, back up the database and encryption key according to your deployment design. Verify that a restore works before changing versions or infrastructure. Keep failed executions available for diagnosis while applying retention rules to invoice content. Completion means the original PDF is preserved, structured JSON exists, validation errors are visible, duplicates are controlled, and only approved data reaches the destination.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Build the first version around deterministic controls. Preserve the PDF, detect empty extraction, select the right extraction path, normalize one schema, validate before delivery, and make writes idempotent. Use human review for uncertainty instead of hiding it behind an AI-generated value.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"can-n8n-extract-data-directly-from-a-scanned-pdf-invoice\">Can n8n extract data directly from a scanned PDF invoice?</h3>\n<p>Yes. A native PDF text node may return little or no text from a scan. Detect that result, then send the binary PDF to an appropriate extraction service before structured extraction. Keep the original file and recovered text together so a reviewer can investigate errors.</p>\n<h3 id=\"should-i-use-an-llm-or-ocr-for-invoice-extraction\">Should I use an LLM or OCR for invoice extraction?</h3>\n<p>Use OCR to recover text from image-only pages. Use an LLM to map that recovered content into your JSON schema. For difficult tables and varied layouts, document AI may provide more useful structure. Validate required fields, totals, confidence, and duplicates before delivery.</p>\n<h3 id=\"how-do-i-stop-n8n-retries-from-creating-duplicate-invoices\">How do I stop n8n retries from creating duplicate invoices?</h3>\n<p>Create an idempotency key from normalized supplier identity, invoice number, currency, and total. Enforce uniqueness in a database and keep a file hash as a second signal. On a repeated webhook or retry, update or skip the existing record instead of inserting another payable.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://n8n.io/workflows/8476-automate-invoice-processing-with-ai-data-extraction-google-drive-and-sheets\" target=\"_blank\" rel=\"noopener noreferrer\">Automate invoice processing with AI data extraction, Google Drive &amp; Sheets | n8n workflow template</a> (n8n.io)</li><li><a href=\"https://github.com/umur957/n8n-invoice-automation\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub - umur957/n8n-invoice-automation: End-to-end n8n workflow to parse PDF invoices from Gmail, extract data with AI (Mistral/Gemini), and save to Google She</a> (github.com)</li></ul>"
  },
  {
    "id": "art-25",
    "slug": "automate-client-onboarding-self-hosted",
    "title": "Automate Client Onboarding Self-Hosted: Intake to Approval",
    "subtitle": "Learn how to automate client onboarding self hosted—from intake to approval—with stack choices, human review gates, safeguards, testing, and failure handling.",
    "excerpt": "To automate client onboarding on a self-hosted system, start with one narrow journey. Move from intake to document review, consent, approval, and handoff. Automate validation, record creation, document requests, reminders, and notifications. Keep document acceptance, consent exceptions, and final approval with a named human reviewer. A small-team stack may include self-hosted forms, PostgreSQL, a CRM, private file storage, e-signature software, SMTP email, and a workflow orchestrator such as n8n. Check each product’s current 2026 documentation before deployment.",
    "description": "Learn how to automate client onboarding self hosted—from intake to approval—with stack choices, human review gates, safeguards, testing, and failure handling.",
    "keyword": "automate client onboarding self hosted",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Business Workflow Desk",
      "bio": "No-code operations, lead intake pipelines, and practical automation guardrails for small teams."
    },
    "date": "2026-12-04",
    "displayDate": "Dec 4, 2026",
    "readingTime": "10 min read",
    "wordCount": 2300,
    "image": "https://tse1.mm.bing.net/th?q=team%20reviewing%20client%20onboarding%20documents&w=948&h=548&c=7",
    "imageAlt": "Team reviewing automated self-hosted client onboarding workflows",
    "tags": [
      "n8n",
      "Webhooks"
    ],
    "toc": [
      {
        "id": "before-you-build-define-the-boundary-and-prerequisites",
        "title": "Before you build: define the boundary and prerequisites",
        "level": 2
      },
      {
        "id": "choose-the-smallest-self-hosted-stack-that-meets-each-requirement",
        "title": "Choose the smallest self-hosted stack that meets each requirement",
        "level": 2
      },
      {
        "id": "build-the-workflow-around-a-durable-client-record",
        "title": "Build the workflow around a durable client record",
        "level": 2
      },
      {
        "id": "secure-it-then-test-the-failures-before-launch",
        "title": "Secure it, then test the failures before launch",
        "level": 2
      },
      {
        "id": "run-the-system-after-handoff-and-decide-whether-self-hosting-still-fits",
        "title": "Run the system after handoff and decide whether self-hosting still fits",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "which-onboarding-steps-should-i-automate-first",
        "title": "Which onboarding steps should I automate first?",
        "level": 3
      },
      {
        "id": "what-must-i-back-up-for-self-hosted-client-onboarding",
        "title": "What must I back up for self-hosted client onboarding?",
        "level": 3
      },
      {
        "id": "is-n8n-enough-to-run-the-whole-onboarding-system",
        "title": "Is n8n enough to run the whole onboarding system?",
        "level": 3
      }
    ],
    "faqs": [
      {
        "question": "Which onboarding steps should I automate first?",
        "answer": "Start with repeatable coordination. Automate field validation, record creation, document requests, reminders, status updates, and internal notifications. Keep document acceptance, consent exceptions, and final approval with a person. This saves coordination work while limiting the risk of a sensitive decision being made without enough context."
      },
      {
        "question": "What must I back up for self-hosted client onboarding?",
        "answer": "Back up the database, uploaded files, secrets or recovery material, and reverse-proxy configuration as one recoverable system. Restoring only PostgreSQL can leave records pointing to missing documents. Restoring only files can lose permissions and workflow state. Run an isolated restore test and verify login, file access, audit history, and pending jobs."
      },
      {
        "question": "Is n8n enough to run the whole onboarding system?",
        "answer": "No. n8n can coordinate events and integrations, but it should not be the only durable record of client history. Pair it with a database, controlled file storage, authentication, email delivery, audit logging, backups, and a clear approval model. Check current n8n documentation for the deployment and retry features you plan to use."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">To automate client onboarding on a self-hosted system, start with one narrow journey. Move from intake to document review, consent, approval, and handoff. Automate validation, record creation, document requests, reminders, and notifications. Keep document acceptance, consent exceptions, and final approval with a named human reviewer. A small-team stack may include self-hosted forms, PostgreSQL, a CRM, private file storage, e-signature software, SMTP email, and a workflow orchestrator such as n8n. Check each product’s current 2026 documentation before deployment.</p>\n<h2 id=\"before-you-build-define-the-boundary-and-prerequisites\">Before you build: define the boundary and prerequisites</h2>\n<p>Start with one service and one client journey. Before using production data, assign ownership, confirm access, define data storage, and prepare testing and retention rules.</p>\n<p>Make sure you have:</p>\n<ul><li>A named owner for workflow design, security, updates, backups, and incident response.</li><li>Access to the accounts, servers, domains, email service, and repositories the system will use.</li><li>A decision about where client data, uploaded files, logs, backups, and secrets will be stored.</li><li>A reviewer who can make human decisions and a documented escalation path for exceptions.</li><li>A retention policy for intake data, documents, consent evidence, signatures, logs, and backups.</li><li>Synthetic client data for testing.</li></ul>\n<p>Record the result of each stage, its owner, and the condition that stops the workflow. This keeps a form submission from quietly becoming an approved client or client-facing deliverable.</p>\n<p>Automate work that follows clear rules:</p>\n<ul><li>Validate required fields and email format.</li><li>Match or flag possible duplicate clients.</li><li>Create a client record and private document workspace.</li><li>Send a document checklist and reminders.</li><li>Record uploads, revisions, signatures, and status changes.</li><li>Notify an internal reviewer when evidence is ready.</li><li>Create an approved handoff only after the reviewer acts.</li></ul>\n<p>Keep these decisions with a person:</p>\n<ul><li>Whether the submitted information is sufficient.</li><li>Whether a document is genuine, current, and acceptable.</li><li>Whether consent is clear for the service and intended data use.</li><li>Whether an exception can be accepted.</li><li>Whether the client should be approved and given access.</li></ul>\n<p>Show this boundary in the data model. Useful statuses include intake_received, needs_information, under_review, changes_requested, ready_for_approval, approved, and rejected. Do not let a worker move a record from evidence received to approved without a named reviewer and timestamp.</p>\n<p>The pilot is ready to design when you can identify the first service and its required fields. You must also know the approval point, the data owner for each record type, and the system operator.</p>\n<h2 id=\"choose-the-smallest-self-hosted-stack-that-meets-each-requirement\">Choose the smallest self-hosted stack that meets each requirement</h2>\n<p>Choose only the components needed for durable records, private files, reliable communication, and accountable approval. Confirm every product’s current features before deployment.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Requirement</th><th>Small starting choice</th><th>Decision to verify</th></tr></thead><tbody><tr><td>Intake forms</td><td>Self-hosted form application</td><td>Required fields, spam controls, exports, webhook behavior</td></tr><tr><td>Client records</td><td>PostgreSQL plus a small CRM such as Twenty CRM</td><td>API support, permissions, custom fields, backups</td></tr><tr><td>Files</td><td>S3-compatible private storage or Paperless-ngx for document handling</td><td>Versioning, access links, retention, encryption</td></tr><tr><td>Signatures</td><td>DocuSeal or another self-hosted e-signature tool</td><td>Signature evidence, templates, legal fit in your jurisdiction</td></tr><tr><td>Workflow</td><td>n8n, self-hosted with a queue or worker design if needed</td><td>Retry behavior, credential storage, webhook security</td></tr><tr><td>Email</td><td>SMTP provider or mail server you operate knowingly</td><td>SPF, DKIM, DMARC, bounces, rate limits, privacy</td></tr><tr><td>Authentication</td><td>Application accounts with MFA, or an identity provider supporting OAuth or OIDC</td><td>MFA, group mapping, session controls, recovery</td></tr><tr><td>Public access</td><td>Caddy or another maintained reverse proxy</td><td>TLS renewal, headers, access logs, network exposure</td></tr><tr><td>Monitoring</td><td>Host metrics, application logs, uptime checks, and alerting</td><td>Failed jobs, storage, certificates, database health</td></tr></tbody></table></div>\n<p>The product names above are starting points. They do not assure current features, availability, security, pricing, or legal suitability. Check each product’s official 2026 documentation, your planned versions, and your email provider’s current requirements.</p>\n<p>Docker Compose can make a pilot repeatable. It does not secure the deployment by itself. Keep PostgreSQL and file storage off the public network. Expose only services that need a browser or webhook endpoint, and put them behind the reverse proxy.</p>\n<p>Give each data type one source of truth. The database should own workflow state and stable IDs. The CRM can hold the working client profile. File storage should hold files. The database should hold file metadata, checksums, ownership, and review state. The workflow tool should coordinate actions, not hold the only copy of client history.</p>\n<p>The stack is sufficiently defined when each data type has one owner. Each public endpoint must have a reason to exist. You must also know how to retry an action without creating a duplicate.</p>\n<figure class=\"article-inline-figure\"><img src=\"https://tse1.mm.bing.net/th?q=client%20onboarding%20documents%20beside%20home%20server&amp;w=624&amp;h=352&amp;c=7\" alt=\"Client onboarding documents are arranged beside a compact self-hosted server.\" width=\"624\" height=\"352\" loading=\"lazy\" referrerpolicy=\"no-referrer\"><figcaption>Client onboarding documents are arranged beside a compact self-hosted server.</figcaption></figure>\n<h2 id=\"build-the-workflow-around-a-durable-client-record\">Build the workflow around a durable client record</h2>\n<p>Build the pilot as a sequence of ten steps. Each step must leave a durable record of what happened and what happens next.</p>\n<ol><li>Define the intake contract.</li></ol>\n<p>Collect only what the first service needs. Mark each field as required, optional, sensitive, or internal. Include a clear consent action with the consent text version and timestamp. Do not store a secret in a form field unless the design specifically protects it.</p>\n<ol start=\"2\"><li>Generate a stable client identifier.</li></ol>\n<p>Create an opaque client_id when the first valid intake arrives. Use it in CRM records, storage paths, signature requests, and workflow logs. Do not use an email address as the only identity key. Addresses can change or use different capitalization and spacing.</p>\n<ol start=\"3\"><li>Check for duplicates before creating related records.</li></ol>\n<p>Normalize the email for comparison. Then search by a combination of approved identifiers. If the match is uncertain, create a review task instead of guessing. Enforce unique constraints where appropriate. Make the create operation safe to repeat.</p>\n<ol start=\"4\"><li>Save the intake and open the document request.</li></ol>\n<p>Store the original submission, schema version, and received time. Create a private workspace such as clients/{client_id}/documents. Then issue short-lived or authenticated upload access. Record each requested document by type and status, rather than relying on a filename.</p>\n<ol start=\"5\"><li>Make uploads and webhooks idempotent.</li></ol>\n<p>An idempotent action has the same result when repeated. Give every event an event_id, every document an upload ID, and every signature request an external request ID. Before processing a webhook, check whether the event was already handled. Before sending email, record a key such as client_id + reminder_type + document_version.</p>\n<ol start=\"6\"><li>Route missing, rejected, and revised documents.</li></ol>\n<p>If required information is absent, set needs_information. Send a private message with a link to the secure portal. If a reviewer rejects a file, store the reason internally, retain the prior version under the retention policy, and create a new revision request. A replacement must not erase the audit trail.</p>\n<ol start=\"7\"><li>Record consent and signatures as separate events.</li></ol>\n<p>Consent to process information, acceptance of terms, and an e-signature are different events. Store the text or template version, actor, timestamp, IP data if your policy permits it, and resulting evidence. Confirm your jurisdiction’s current legal requirements before relying on a signature method.</p>\n<ol start=\"8\"><li>Add the human approval gate.</li></ol>\n<p>When all required evidence is present, notify the assigned reviewer. The reviewer should see the record, document versions, consent evidence, and exception notes. Only explicit approval changes the status to approved and starts the handoff.</p>\n<ol start=\"9\"><li>Send private, retry-safe notifications.</li></ol>\n<p>Do not put sensitive documents or detailed client data in email. Send a minimal notice with an authenticated portal link. Treat sent as a queued outcome, not proof of delivery. Verify SPF, DKIM, DMARC, bounce handling, rate limits, and inbox behavior with the chosen SMTP service. Failed email jobs should retry with a limit. Then create an internal alert instead of sending duplicates indefinitely.</p>\n<ol start=\"10\"><li>Create the handoff once.</li></ol>\n<p>Use the approval event and its idempotency key to create the project space, internal task, and welcome message. If a worker crashes after creating the project but before recording success, the retry must find the existing external ID and continue safely. The step is complete when the approved record shows linked CRM, storage, signature, and handoff IDs. Add an audit entry for each transition.</p>\n<h2 id=\"secure-it-then-test-the-failures-before-launch\">Secure it, then test the failures before launch</h2>\n<p>Secure the system through access limits, audit records, backups, and recovery tests. Before inviting real clients, use synthetic data and test every listed failure path.</p>\n<p>Security starts with access boundaries and recovery, not with a container image. Give clients access only to their own portal records and files. Give reviewers the least access needed for their work. Keep administration separate from routine review.</p>\n<p>Use MFA for administrators and reviewers. Store API keys and SMTP credentials in a secrets mechanism or protected environment configuration, not in workflow notes or source control. Rotate them when staff change or a provider reports exposure. Encrypt traffic with current TLS, encrypt storage where supported, and restrict database access to the application network.</p>\n<p>Keep an audit trail for logins, record creation, status changes, downloads, consent, signature events, approvals, rejected files, and administrative changes. Logs should not dump document contents or access tokens. Define retention before launch: what you keep, why you keep it, who can delete it, and how legal or contractual holds change that process.</p>\n<p>Back up PostgreSQL, uploaded files, encryption or secret-recovery material, and reverse-proxy configuration. A backup badge proves little. Restore the database, files, secrets, and proxy configuration together in an isolated environment. Then verify that links, permissions, and workflow credentials still work.</p>\n<p>Use synthetic client data during testing. Before inviting real clients, run these checks:</p>\n<ul><li>Submit missing required fields and confirm the form blocks or clearly flags them.</li><li>Submit the same event twice and confirm that only one client, folder, and confirmation exists.</li><li>Upload an invalid file, then a corrected revision, and confirm that history and status are correct.</li><li>Reject a document and confirm that the client receives a safe request without internal notes.</li><li>Deliver a duplicate webhook and confirm that it creates no repeated signature request or message.</li><li>Stop the email dependency and confirm that the workflow records a failure and alerts staff.</li><li>Stop a worker after an external create action, restart it, and confirm retry safety.</li><li>Expire an upload link and confirm that access is denied without damaging the record.</li><li>Remove a reviewer temporarily and confirm that work is queued rather than lost.</li><li>Restore the full backup set and verify a test login, file download, audit entry, and pending job.</li></ul>\n<p>Stop the pilot if you cannot explain where a failed action resumes, who is alerted, or how an accidental duplicate is removed. Fix that path before production data enters the system.</p>\n<p>The test phase is complete when the synthetic journey reaches approval and handoff. Each listed failure must have a visible recovery path. The isolated restore must open a file, show the audit trail, and resume pending work.</p>\n<h2 id=\"run-the-system-after-handoff-and-decide-whether-self-hosting-still-fits\">Run the system after handoff and decide whether self-hosting still fits</h2>\n<p>Self-hosting remains safe only when someone owns the system after launch. Assign duties, monitor health, test updates, and repeat restore drills. If your team cannot operate these controls, reconsider whether self-hosting fits.</p>\n<p>Assign responsibility for patch review, dependency updates, certificate renewal, storage capacity, failed jobs, user access, backup checks, and incident response. Record these duties in a short runbook instead of leaving them in the builder’s memory.</p>\n<p>Monitor client progress and system health. Track new intake events, stuck statuses, failed workflow executions, repeated retries, queue age, database and storage capacity, certificate expiry, SMTP bounces, and unexpected administrator activity. Alerts should identify a person and a recovery action.</p>\n<p>Update in a maintenance window after reviewing release notes and confirming a recent backup. Test the update in a copy of the stack when it affects authentication, files, the database, or workflow execution. Keep a rollback plan. Do not delete the previous database or file backup until the new version passes its checks.</p>\n<p>Repeat restore drills. Restore the system into an isolated environment. Log in with a test account, open an uploaded file, inspect the audit trail, and resume a pending workflow. Document the result and any missing configuration.</p>\n<p>Self-hosting may be a poor fit if nobody owns patching, recovery, security review, and email troubleshooting. It may also fail when your team cannot provide timely client support during an outage. Regulatory or contractual duties may require controls you cannot operate confidently. A managed onboarding platform can reduce that operational load. You still need to check its data location, subprocessors, export path, retention controls, audit features, and contract terms.</p>\n<p>The system is ready for routine use when ownership is documented, alerts reach a responsible person, updates have a rollback path, and a recent restore drill has succeeded. Start with the thin pilot. Expand only after intake, document review, approval, handoff, failure alerts, and restore have worked with safe test data.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>The right self-hosted design is a controlled workflow, not a pile of containers. Keep the client record durable, make every external action retry-safe, protect private data, and leave judgment with a named reviewer. If your team cannot maintain and restore the system, managed software is a sound operational decision rather than a failure of technical ambition.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"which-onboarding-steps-should-i-automate-first\">Which onboarding steps should I automate first?</h3>\n<p>Start with repeatable coordination. Automate field validation, record creation, document requests, reminders, status updates, and internal notifications. Keep document acceptance, consent exceptions, and final approval with a person. This saves coordination work while limiting the risk of a sensitive decision being made without enough context.</p>\n<h3 id=\"what-must-i-back-up-for-self-hosted-client-onboarding\">What must I back up for self-hosted client onboarding?</h3>\n<p>Back up the database, uploaded files, secrets or recovery material, and reverse-proxy configuration as one recoverable system. Restoring only PostgreSQL can leave records pointing to missing documents. Restoring only files can lose permissions and workflow state. Run an isolated restore test and verify login, file access, audit history, and pending jobs.</p>\n<h3 id=\"is-n8n-enough-to-run-the-whole-onboarding-system\">Is n8n enough to run the whole onboarding system?</h3>\n<p>No. n8n can coordinate events and integrations, but it should not be the only durable record of client history. Pair it with a database, controlled file storage, authentication, email delivery, audit logging, backups, and a clear approval model. Check current n8n documentation for the deployment and retry features you plan to use.</p>"
  },
  {
    "id": "art-26",
    "slug": "self-hosted-n8n-backup-s3",
    "title": "Back Up Self-Hosted n8n to S3 Without Losing Your Instance",
    "subtitle": "Learn how to back up self-hosted n8n workflows to S3, protect keys and databases, verify copies, and restore one workflow or the full instance safely.",
    "excerpt": "Yes. A self-hosted n8n workflow can export workflow JSON and upload it to Amazon S3 or compatible object storage. A disaster-recovery backup needs more than workflow JSON. Include the database, `N8N_ENCRYPTION_KEY`, credentials or a safe recreation plan, needed execution data, and deployment settings. Then prove you can restore the objects in an isolated n8n instance.",
    "description": "Learn how to back up self-hosted n8n workflows to S3, protect keys and databases, verify copies, and restore one workflow or the full instance safely.",
    "keyword": "backup self hosted n8n workflows s3",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Automation & Infrastructure Desk",
      "bio": "Engineering guides focused on reliable self-hosted workflows, reverse proxies, and production diagnostics."
    },
    "date": "2026-12-03",
    "displayDate": "Dec 3, 2026",
    "readingTime": "9 min read",
    "wordCount": 1933,
    "image": "https://tse1.mm.bing.net/th?q=S3%20cloud%20backup%20server%20terminal&w=948&h=548&c=7",
    "imageAlt": "Self-hosted n8n database and encryption key backup to S3 storage",
    "tags": [
      "n8n",
      "Docker"
    ],
    "toc": [
      {
        "id": "the-short-answer-export-workflows-but-do-not-stop-there",
        "title": "The short answer: export workflows, but do not stop there",
        "level": 2
      },
      {
        "id": "decide-what-your-n8n-backup-must-contain",
        "title": "Decide what your n8n backup must contain",
        "level": 2
      },
      {
        "id": "build-an-s3-backup-that-cannot-quietly-expose-secrets",
        "title": "Build an S3 backup that cannot quietly expose secrets",
        "level": 2
      },
      {
        "id": "verify-the-object-and-rehearse-a-real-restore",
        "title": "Verify the object and rehearse a real restore",
        "level": 2
      },
      {
        "id": "use-this-failure-checklist-before-you-trust-the-backup",
        "title": "Use this failure checklist before you trust the backup",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "can-an-n8n-workflow-back-itself-up-to-s3",
        "title": "Can an n8n workflow back itself up to S3?",
        "level": 3
      },
      {
        "id": "are-credentials-included-in-an-n8n-workflow-export",
        "title": "Are credentials included in an n8n workflow export?",
        "level": 3
      },
      {
        "id": "should-i-use-the-n8n-cli-api-or-a-database-dump",
        "title": "Should I use the n8n CLI, API, or a database dump?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Can an n8n workflow back itself up to S3?",
        "answer": "Yes. An n8n workflow can use the API or export steps with an S3 node to save workflow JSON. Published templates also describe workflow and credential backups for self-hosted installations. It cannot be the only backup. The workflow stops being available if n8n, its database, credentials, or encryption key is unavailable. Use an external scheduled job for the database and full-instance backup."
      },
      {
        "question": "Are credentials included in an n8n workflow export?",
        "answer": "Not necessarily, and you should not treat them as safely included. Workflow JSON may reference credentials without containing usable secret values. Encrypted credential data needs the matching N8N_ENCRYPTION_KEY. Check your n8n version's export behavior, protect any credential export, and test a disposable restore before calling the backup complete."
      },
      {
        "question": "Should I use the n8n CLI, API, or a database dump?",
        "answer": "Use the CLI or API for portable workflow definitions. Use a database dump for full-instance recovery. The CLI supports scheduled exports, the API works from a separate backup service, and the database preserves application state that workflow JSON cannot. Docker volume copies alone are insufficient when PostgreSQL, Redis, or mounted data lives elsewhere."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">Yes. A self-hosted n8n workflow can export workflow JSON and upload it to Amazon S3 or compatible object storage. A disaster-recovery backup needs more than workflow JSON. Include the database, <code>N8N_ENCRYPTION_KEY</code>, credentials or a safe recreation plan, needed execution data, and deployment settings. Then prove you can restore the objects in an isolated n8n instance.</p>\n<h2 id=\"the-short-answer-export-workflows-but-do-not-stop-there\">The short answer: export workflows, but do not stop there</h2>\n<p>Workflow JSON can recreate nodes, connections, names, and settings. It cannot recreate the database, encrypted credentials, users, execution history, encryption key, or Docker configuration.</p>\n<p>A practical backup set contains:</p>\n<ul><li>Workflow definitions from the n8n CLI, API, or a controlled filesystem process.</li><li>The database, usually SQLite or PostgreSQL. Include records for users, credentials, workflow state, and retained execution data.</li><li>The exact N8N_ENCRYPTION_KEY, stored separately from ordinary application settings and protected by recovery controls.</li><li>Docker Compose files, image references, reverse-proxy settings, mounted paths, environment-variable names, and deployment scripts.</li><li>External queue-mode services, such as PostgreSQL and Redis, with their connection settings.</li><li>Execution data needed for recovery, auditing, or investigation. Large execution histories can use a separate retention policy.</li></ul>\n<p>The n8n template research describes exporting workflows and credentials to S3-compatible storage. Credential export needs a self-hosted installation with filesystem access. Confirm its behavior for the n8n release you run. An ordinary workflow export may not contain usable credential secrets. Encrypted credential data also needs the matching encryption key.</p>\n<p>Treat workflow export as one layer. Independent backups of the database, configuration, key, and dependencies support full-instance recovery.</p>\n<figure class=\"article-inline-figure\"><img src=\"https://tse1.mm.bing.net/th?q=n8n%20server%20with%20database%20backup%20files&amp;w=624&amp;h=352&amp;c=7\" alt=\"A self-hosted n8n server is shown with database backup files for preserving the instance.\" width=\"624\" height=\"352\" loading=\"lazy\" referrerpolicy=\"no-referrer\"><figcaption>A self-hosted n8n server is shown with database backup files for preserving the instance.</figcaption></figure>\n<h2 id=\"decide-what-your-n8n-backup-must-contain\">Decide what your n8n backup must contain</h2>\n<p>First, choose the recovery result you need. The source and restore method differ for Docker with SQLite, Docker with PostgreSQL, and queue mode.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Recovery outcome</th><th>Data to preserve</th><th>Suitable source</th></tr></thead><tbody><tr><td>Recover one workflow</td><td>That workflow&#x27;s JSON and referenced credential names</td><td>CLI or API export</td></tr><tr><td>Rebuild workflows on a clean instance</td><td>All workflow JSON, deployment settings, and safely recreated credentials</td><td>CLI or API plus secret management</td></tr><tr><td>Recover the n8n application</td><td>Database, encryption key, configuration, and application version</td><td>Database dump plus configuration backup</td></tr><tr><td>Recover queue mode</td><td>PostgreSQL, Redis configuration, workers, main process, and deployment files</td><td>Database and infrastructure backup</td></tr><tr><td>Investigate past runs</td><td>Execution data and files referenced by those runs</td><td>Database and separate file backup</td></tr></tbody></table></div>\n<p>With Docker, copying a volume is not automatically a full backup. It can miss an external PostgreSQL database, Redis, mounted binary-data directories, or the Compose and environment files needed to start the same layout. Queue mode expands the recovery boundary. Back up the database and queue dependency, then record worker and main-process settings.</p>\n<p>For workflow exports, follow the current CLI instructions for your n8n version. This commonly used command exports all workflows, but flags and credential-export behavior can change:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">n8n CLI</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">n8n export:workflow --all --output=/backup/workflows.json</code></pre></div>\n<p>Read the official n8n CLI documentation before using this command in production. The API helps when a separate backup host can authenticate to n8n. Filesystem and database backups are the relevant layers for full-instance recovery.</p>\n<p>Keep N8N_ENCRYPTION_KEY, database passwords, API tokens, and exported credential material out of ordinary workflow JSON and public repositories. Store them in a restricted secret store or encrypted backup archive. If you use an n8n credential-export procedure, confirm its filesystem requirements and behavior for your installed release before you rely on it.</p>\n<h2 id=\"build-an-s3-backup-that-cannot-quietly-expose-secrets\">Build an S3 backup that cannot quietly expose secrets</h2>\n<p>Use a separate disaster-recovery job, even if an n8n workflow also exports workflow JSON. A workflow inside n8n cannot help if n8n, its database, or its credential encryption key is unavailable. The n8n template approach offers a secondary export. It retrieves workflows through the API, stores them under structured S3 paths, and can export credentials for self-hosted installations with filesystem access.</p>\n<p>Create a dedicated S3 bucket or backup prefix. Give each job a separate IAM identity with only the actions it needs. A write job may create objects under a backup prefix. A restore operator needs read access, while retention cleanup needs delete access. Do not give the n8n runtime broad administrator rights. Confirm IAM action names and policy conditions in current AWS documentation, especially with KMS or an S3-compatible provider.</p>\n<p>Enable bucket encryption and object versioning where supported. Customer-managed KMS encryption also needs the required key permissions for the backup identity. Add retention through bucket lifecycle controls or the backup system. Confirm that it cannot delete the only known-good restore point. For immutable protection, check whether the provider supports object lock or equivalent retention control, and configure it before use.</p>\n<p>Use predictable, non-secret object names. For example:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">S3 object names</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-text\">n8n-backups/instance-a/2026-12-06T020000Z/workflows.json\nn8n-backups/instance-a/2026-12-06T020000Z/postgres.sql.gz\nn8n-backups/instance-a/2026-12-06T020000Z/manifest.json</code></pre></div>\n<p>The manifest should record the backup timestamp, source instance, n8n version, database type, export counts, archive names, and checksums. It must not contain passwords or encryption keys. Keep key material in a separately protected object or secret store. Give access only to the recovery process.</p>\n<p>A separate host, scheduled job, or backup service should collect the database dump and configuration before uploading them. For PostgreSQL, use a version-appropriate pg_dump process and test its output. For SQLite, follow current n8n guidance on stopping or quiescing n8n before copying the database. An online file copy can be inconsistent. Apply the same care to binary data and mounted directories.</p>\n<p>An n8n schedule can upload workflow JSON through the API and an S3 node. One published template uses paths such as workflows/{workflowId}/{date}.json and includes retention handling. Keep this as a secondary export, not the only copy. Run the independent job outside n8n. It should not depend on the same server, database, credentials, or network path it protects.</p>\n<p>Before automating deletion, upload a new backup and verify it. Confirm that at least one older restore point remains. Use the AWS CLI or an equivalent client only from a protected machine. Supply credentials through its supported mechanism, not shell history or source files.</p>\n<h2 id=\"verify-the-object-and-rehearse-a-real-restore\">Verify the object and rehearse a real restore</h2>\n<p>A successful S3 upload proves only that an object was accepted. It does not prove that the file is complete, readable, decryptable, or usable by n8n. A real restore test must check the files, credentials, workflows, database, and deployment.</p>\n<ol><li>Record the expected inventory before export. Count workflows, identify the database dump, and note the n8n version and backup timestamp.</li><li>Export the workflows and create database and configuration backups. Stop the job if a required source is missing or a dump command returns an error.</li><li>Upload each object to its dated S3 prefix. Write the manifest only after every required upload finishes.</li><li>Download the objects into a temporary directory with a separate read-capable identity. Compare downloaded checksums with the manifest. Confirm that archive sizes are plausible for this instance.</li><li>Parse the workflow export as JSON. Compare its workflow count with the source count. Check expected workflow IDs and names without printing credential values.</li><li>Inspect S3 metadata, version IDs where enabled, timestamps, and encryption status. Confirm that the object remains readable after the upload process ends.</li><li>Restore one workflow into a disposable n8n instance. Use the matching encryption key when encrypted credentials are part of the test. Otherwise, deliberately recreate credentials if the export excludes their secret values.</li><li>Run a safe test execution with external side effects disabled or replaced. Confirm that nodes load, credentials resolve as intended, expressions work, and the workflow can be activated without contacting production systems.</li><li>Restore the full instance into an isolated environment. Recreate Docker or Compose settings, restore the database, place the encryption key in the expected environment setting, restore required mounted files, and start the main process before workers.</li><li>If you use queue mode, restore PostgreSQL and the queue dependency. Start the matching worker configuration. Check that jobs are claimed, executions are recorded, and no test event can reach production.</li></ol>\n<p>The restore is complete when the disposable instance starts, expected workflows and credentials work, a controlled execution completes, and restored data matches the manifest. If any condition fails, mark the backup untrusted and stop the drill. Do not change production.</p>\n<h2 id=\"use-this-failure-checklist-before-you-trust-the-backup\">Use this failure checklist before you trust the backup</h2>\n<p>Run these checks after every backup change and on a schedule that fits your recovery needs. Confirm current n8n export behavior, CLI flags, credential handling, and AWS or S3-compatible storage policies in the official documentation for your versions and provider.</p>\n<ul><li><strong>Credential leakage:</strong> Search manifests, logs, temporary files, and workflow exports for tokens, passwords, private keys, and credential values. Remove temporary files according to your operating system and secret-management policy.</li><li><strong>Missing encryption key:</strong> Confirm that the key uses a separately protected backup path. Test that a disposable restore can decrypt the restored credential records.</li><li><strong>Database omission:</strong> Confirm that the backup includes n8n&#x27;s real database. A Docker volume copy is misleading if production uses external PostgreSQL.</li><li><strong>Expired S3 credentials:</strong> Alert on authentication failures. Test the backup identity before its key-rotation deadline. Prefer short-lived or role-based access where supported.</li><li><strong>Partial uploads:</strong> Require every expected object and a completed manifest. A zero-length or truncated workflow file must fail the job.</li><li><strong>Wrong permissions:</strong> Test write, read, version-listing, and retention operations with separate identities. Least privilege means deciding these permissions separately, not granting one identity full bucket control.</li><li><strong>Circular scheduling:</strong> Keep the disaster-recovery copy outside n8n. An internal schedule is a convenience export, not an independent backup.</li><li><strong>Silent workflow changes:</strong> Compare export counts and IDs with the previous manifest. A sudden empty export should alert instead of replacing the last known-good copy.</li><li><strong>Retention mistakes:</strong> Check lifecycle and versioning behavior in the provider console or API. Confirm that cleanup cannot remove every restorable version.</li><li><strong>Untested restore:</strong> Record the date and result of the last disposable restore. An upload is not a recovery test until n8n can read the data and perform a controlled execution.</li></ul>\n<p>Configure alerts for failed jobs, missing manifests, unexpected count changes, checksum mismatches, permission errors, and restore-test failures. Keep the runbook with the backup location, but not with unprotected secrets.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>A sound self-hosted n8n backup has two layers. The first is a portable workflow export for quick recovery. The second is an independent disaster-recovery set with the database, encryption key, credential strategy, deployment configuration, and queue or file dependencies. Store both in protected, versioned S3 storage. Verify downloads and checksums, then rehearse a disposable restore. That turns an S3 object into a recovery plan.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"can-an-n8n-workflow-back-itself-up-to-s3\">Can an n8n workflow back itself up to S3?</h3>\n<p>Yes. An n8n workflow can use the API or export steps with an S3 node to save workflow JSON. Published templates also describe workflow and credential backups for self-hosted installations. It cannot be the only backup. The workflow stops being available if n8n, its database, credentials, or encryption key is unavailable. Use an external scheduled job for the database and full-instance backup.</p>\n<h3 id=\"are-credentials-included-in-an-n8n-workflow-export\">Are credentials included in an n8n workflow export?</h3>\n<p>Not necessarily, and you should not treat them as safely included. Workflow JSON may reference credentials without containing usable secret values. Encrypted credential data needs the matching <code>N8N_ENCRYPTION_KEY</code>. Check your n8n version&#x27;s export behavior, protect any credential export, and test a disposable restore before calling the backup complete.</p>\n<h3 id=\"should-i-use-the-n8n-cli-api-or-a-database-dump\">Should I use the n8n CLI, API, or a database dump?</h3>\n<p>Use the CLI or API for portable workflow definitions. Use a database dump for full-instance recovery. The CLI supports scheduled exports, the API works from a separate backup service, and the database preserves application state that workflow JSON cannot. Docker volume copies alone are insufficient when PostgreSQL, Redis, or mounted data lives elsewhere.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://n8n.io/workflows/6436-automate-workflow-and-credentials-backup-to-s3-with-retention-management\" target=\"_blank\" rel=\"noopener noreferrer\">Automate workflow &amp; credentials backup to S3 with retention management | n8n workflow template</a> (n8n.io)</li><li><a href=\"https://n8nworkflows.xyz/workflows/automate-workflow-credentials-backup-to-s3-with-retention-management-6436\" target=\"_blank\" rel=\"noopener noreferrer\">Automate Workflow &amp; Credentials Backup to S3 with Retention Management | N8N Workflows</a> (n8nworkflows.xyz)</li></ul>"
  },
  {
    "id": "art-27",
    "slug": "coolify-4-2-security-update-checklist",
    "title": "Coolify 4.2 Security Update: Checklist and Verification",
    "subtitle": "Use this Coolify 4.2 security update checklist to confirm the release, protect backups and secrets, verify services, and preserve a tested rollback path.",
    "excerpt": "For a Coolify 4.2 security update, first confirm the supported target and upgrade path. Use the release notes, security advisory, and upgrade guide available for the change. Prepare a tested recovery set next. Then update the control plane for your installation. Verify the dashboard, API, proxy, applications, certificates, jobs, webhooks, credentials, backups, and restoration path.",
    "description": "Use this Coolify 4.2 security update checklist to confirm the release, protect backups and secrets, verify services, and preserve a tested rollback path.",
    "keyword": "coolify 4.2 security update checklist",
    "category": "cybersecurity",
    "categoryLabel": "Cybersecurity",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Security & Systems Desk",
      "bio": "Practical Linux networking, container hardening, and zero-trust infrastructure playbooks."
    },
    "date": "2026-12-02",
    "displayDate": "Dec 2, 2026",
    "readingTime": "10 min read",
    "wordCount": 2075,
    "image": "https://tse1.mm.bing.net/th?q=Coolify%20server%20security%20update%20dashboard&w=948&h=548&c=7",
    "imageAlt": "Coolify 4.2 security update verification dashboard and host checklist",
    "tags": [
      "Coolify",
      "Backups"
    ],
    "toc": [
      {
        "id": "confirm-the-target-installation-and-compatibility",
        "title": "Confirm the target, installation, and compatibility",
        "level": 2
      },
      {
        "id": "prepare-access-backups-and-recovery-materials",
        "title": "Prepare access, backups, and recovery materials",
        "level": 2
      },
      {
        "id": "apply-the-update-using-the-documented-path",
        "title": "Apply the update using the documented path",
        "level": 2
      },
      {
        "id": "verify-the-control-plane-services-and-security-controls",
        "title": "Verify the control plane, services, and security controls",
        "level": 2
      },
      {
        "id": "stop-recover-and-close-the-change",
        "title": "Stop, recover, and close the change",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "should-i-update-to-coolify-4-2-0-or-4-2-1",
        "title": "Should I update to Coolify 4.2.0 or 4.2.1?",
        "level": 3
      },
      {
        "id": "does-a-provider-snapshot-replace-a-coolify-backup",
        "title": "Does a provider snapshot replace a Coolify backup?",
        "level": 3
      },
      {
        "id": "what-if-the-dashboard-loads-but-applications-fail",
        "title": "What if the dashboard loads but applications fail?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Should I update to Coolify 4.2.0 or 4.2.1?",
        "answer": "Check the security advisory and release notes before changing production. The supplied advisory identifies 4.2.1 as the first patched release for the 4.2.x line. Another report discusses 4.2.0 for a different set of fixes. Use the supported stable release that covers your exposure and installation."
      },
      {
        "question": "Does a provider snapshot replace a Coolify backup?",
        "answer": "No. A provider snapshot can help recover the server, but it does not prove that Coolify's database, encryption key, persistent volumes, deployment credentials, and object-store access form a usable recovery set. Perform an isolated restoration check. Keep the snapshot with the application-aware backups."
      },
      {
        "question": "What if the dashboard loads but applications fail?",
        "answer": "Treat that as a partial failure. Test the real hostname, then inspect proxy routing, DNS, firewall ports, certificates, application health, and logs. Preserve evidence before changing anything. After identifying whether the fault is in Coolify, the host, proxy, DNS, or application, choose the least destructive documented recovery path."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">For a Coolify 4.2 security update, first confirm the supported target and upgrade path. Use the release notes, security advisory, and upgrade guide available for the change. Prepare a tested recovery set next. Then update the control plane for your installation. Verify the dashboard, API, proxy, applications, certificates, jobs, webhooks, credentials, backups, and restoration path.</p>\n<h2 id=\"confirm-the-target-installation-and-compatibility\">Confirm the target, installation, and compatibility</h2>\n<p>Start by confirming what you will update and whether the documented path fits your installation. Record the installed version, approved target, installation method, host, and affected workloads. Check the release information, security advisories, and upgrade guide on the day of the change.</p>\n<p>The supplied advisory lists v4.2.1 as the first patched release for the 4.2.x line. It also says to use the current stable release for later fixes. A separate report describes Coolify 4.2.0 as fixing four severe cross-tenant flaws. These references cover different release points. Do not assume either version is the final target. Confirm whether you need the 4.2 security release or a newer supported stable release.</p>\n<p>Make sure the procedure matches your installation. This may be the supported installer or an existing Docker deployment. The supplied advisory requires a running, stable Coolify release. It does not support beta, release-candidate, or nightly builds. Check the requirements for your exact version before proceeding.</p>\n<p>Record these details in the change ticket:</p>\n<ul><li>Current and approved target Coolify versions.</li><li>Installation method, host operating system, Docker version, storage location, proxy, DNS provider, and external backup store.</li><li>Applications, databases, queues, scheduled jobs, webhooks, and certificates affected by the window.</li><li>Change owner, rollback approver, and the person who can access the hosting-provider console.</li><li>Start time, maintenance message, expected service impact, and stop time.</li></ul>\n<p>Set stop conditions before you begin. Stop for an unverified target or installation path. Also stop for an untested backup, no working SSH or console path, low disk space, unexpected Docker state, or a failed post-update health check. Keep one SSH session open. Confirm an out-of-band provider-console path.</p>\n<h2 id=\"prepare-access-backups-and-recovery-materials\">Prepare access, backups, and recovery materials</h2>\n<p>Prepare access and recovery materials before changing Coolify. Back up every input needed for restoration, not just the application data. A successful backup message is insufficient if it omits the encryption key, database, volumes, credentials, or object-store access. Test the recovery set before the change.</p>\n<ol><li>Confirm administrative access to the Coolify dashboard, host over SSH, hosting-provider console, DNS provider, proxy or load balancer, and backup destination. At least one tested administrator must authenticate without a token you plan to rotate. Stop if an essential path depends on an unverified credential.</li><li>Check the host with read-only commands suited to its operating system and provider. Review free disk space, memory pressure, CPU load, Docker daemon health, running containers, recent host errors, and provider-snapshot status. Save the output in the evidence bundle.</li><li>Record the installed Coolify version, container status, recent Coolify logs, Docker version, host kernel or operating-system version, exposed ports, firewall rules, reverse-proxy configuration, DNS records, and certificate expiry information. Review UFW only when UFW is the firewall in use. Do not disable the firewall or TLS to make the update pass.</li><li>In Coolify, review Settings, Servers, Teams, Users, API tokens, SSH keys, webhooks, environment variables, and deployment credentials. Remove unused access. Investigate any unexpected account, key, token, server, webhook, or destination. Confirm each managed server uses the intended SSH port, key, user, and host.</li><li>Create and label a recovery set. Include the Coolify database, encryption key, environment variables, deployment credentials, SSH keys or other connection material, persistent application data, proxy configuration, and backup-store credentials. Add the exact Coolify version and host details needed to interpret the files.</li><li>Restore the recovery set in an isolated or otherwise approved recovery environment. Confirm that the database opens, encrypted values can be decrypted with the saved key, persistent volumes are readable, and the object store is accessible. A provider snapshot helps, but it does not replace an application-aware backup and restoration check.</li><li>Test a representative application through its real public hostname. Record its HTTP response, a safe health check, logs, dependent database or queue check, webhook test, and expected next scheduled-job run. Stop before the update if the workload is already unhealthy or the recovery set cannot be restored.</li></ol>\n<p>The result should be a dated evidence bundle, a known-good application response, and a recovery point another operator can find. Do not rotate credentials or keys needed for rollback until the replacement access path has been tested.</p>\n<h2 id=\"apply-the-update-using-the-documented-path\">Apply the update using the documented path</h2>\n<p>Apply the update only through the documented path for your installation and approved target. Do not copy a command from another Coolify minor version or an unofficial post. Record what happens during the update, and stop when the observed state differs from the expected state.</p>\n<ol><li>Announce the maintenance window and pause changes from other operators. Record the current deployment state. Take a final snapshot of the evidence bundle.</li><li>Follow the current upgrade guide for the recorded installation method. For the dashboard procedure in the supplied advisory, open Settings → Update, select Check now, and then Update. Confirm that the displayed target matches the approved change.</li><li>If the instructions require an SSH patch script, connect to the server running Coolify. Copy the complete command from the current documentation. The supplied advisory shows the prefix curl -fsSL | sudo bash, but its URL is absent from the evidence. Do not run the incomplete form. Verify the host and target before executing the complete command.</li><li>If recovery instructions require a version-pinned command, use the exact syntax and target in the current documentation. The supplied material shows curl -fsSL | sudo bash -s 4.0.1 for a specific beta or older-release recovery case. It is not a general 4.2 update command. Do not substitute 4.0.1 for the approved 4.2 target.</li><li>Watch the update from SSH and the provider console. Record the command or UI location, timestamp, displayed version, container-recreation messages, warnings, and host status. Stop if the dashboard session drops unexpectedly, the Coolify container is unhealthy, data or containers are unexpectedly removed, or the host reports an error. Preserve the first logs and status output before trying another fix.</li><li>Wait for a healthy control plane before changing application deployments. The supplied advisory says its security update recreates only the Coolify container while leaving deployed application containers running. Confirm that behavior for the exact release and installation. Do not restart or redeploy every workload reflexively.</li><li>Save the new version output, container status, logs, and changed configuration. The expected result is a healthy control plane on the approved target with the original evidence intact.</li></ol>\n<h2 id=\"verify-the-control-plane-services-and-security-controls\">Verify the control plane, services, and security controls</h2>\n<p>A loaded dashboard proves only that one control-plane path responds. Verify the control plane, services, and security controls separately. Attach evidence for every check before declaring success. Use real hostnames and safe requests where the procedure calls for them.</p>\n<ol><li>Sign in to the dashboard with the normal administrator account. Confirm the displayed Coolify version matches the approved target. Check that the expected teams and servers are present. Confirm that no unplanned user or token appeared.</li><li>Send a permitted, non-destructive API request with an approved token. Confirm a successful response. Check that the token scope and expiration still match policy. Do not put token values in the change record.</li><li>Check the Coolify server connection and SSH key status. Confirm that the configured host, port, user, key, and permissions still work without weakening SSH verification. If the SSH port changed, update the firewall and Coolify server settings together. Changing the daemon first can lock you out.</li><li>Test the reverse proxy and a representative application through its real DNS name. Confirm the expected HTTP status, redirect behavior, application health, logs, and dependent database or queue connection. Check internal and public entry points when the architecture uses both.</li><li>Inspect TLS certificates and renewal configuration. For Traefik and Let&#x27;s Encrypt, confirm that the hostname presents the correct certificate. Review renewal logs instead of assuming renewal is healthy. The supplied hardening material says Let&#x27;s Encrypt certificates are valid for 90 days and Traefik renews them before expiry. Monitor for renewal failures.</li><li>Use a safe staging application or controlled deployment. Test image retrieval, build or release steps, environment-variable injection, health checks, proxy routing, and rollback behavior. Stop if a deployment exposes secrets, targets the wrong server, or remains unhealthy.</li><li>Test one webhook end to end. Confirm that the receiving system records the event. Verify scheduled jobs, queues, database backups, and log collection. Account for delayed webhooks and jobs caused by the maintenance window.</li><li>Run a backup after the update. Verify its report, destination, object-store access, and retention behavior. Repeat a small restoration check if storage, encryption, or database behavior changed.</li></ol>\n<p>Mark every check pass or fail with its timestamp, hostname, version, safe request result, relevant log reference, and operator. Success requires a healthy control plane plus working routing, applications, certificates, automation, backups, and recovery.</p>\n<h2 id=\"stop-recover-and-close-the-change\">Stop, recover, and close the change</h2>\n<p>Use the least destructive recovery action that restores service. Preserve evidence before changing the failed state. Then follow the official recovery procedure for the exact installed release. Do not treat a control-plane rollback as a fix for every proxy, DNS, application, or data problem.</p>\n<ul><li>If the update fails before changing the control plane, keep the old evidence, inspect the error, and stop. Do not delete containers or volumes while the failure is unexplained.</li><li>If the dashboard is unavailable but the host is reachable, use SSH or the provider console to collect container status and logs. Then follow the current Coolify recovery instructions.</li><li>If the proxy fails while Coolify is healthy, check proxy logs, configuration, DNS, firewall ports, and certificates. Restore the last known-good proxy configuration only after confirming the target file and preserving the current copy.</li><li>If applications are unreachable while their containers are running, compare DNS, proxy routing, ports, health checks, certificates, and application logs. A control-plane rollback may not repair an application or DNS fault.</li><li>If data or encrypted settings appear missing, stop writes where practical. Restore the database, encryption key, volumes, and credentials as a matched recovery set. Never restore an encrypted database without its corresponding key.</li><li>If the new control plane is unhealthy and the official guide documents a version-pinned recovery path, use it for the exact installed release. The supplied advisory describes a beta or older-release route. It first installs a specified security release and then continues through the dashboard. It is not a universal rollback recipe.</li></ul>\n<p>After recovery, repeat the dashboard, API, proxy, representative application, certificate, webhook, scheduled-job, backup, and restoration checks. Close the change only after recording the approved target, before-and-after versions, owners, timestamps, commands or UI locations, failures, remediation, final approval, and usable recovery evidence.</p>\n<p>If the update exposed unexpected environment-variable names or suspicious access, preserve the database and logs for review. The supplied advisory recommends auditing application environment-variable keys against a strict uppercase-and-underscore naming pattern. That pattern is an investigation aid, not proof that a value is malicious.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>The update is complete when the approved Coolify target is recorded and the recovery set can be restored. The control plane must be healthy, real application traffic must work, and certificates and automation must remain intact. Backups must succeed, and the rollback path must still work. Recheck the current security and upgrade guidance before the next change.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"should-i-update-to-coolify-4-2-0-or-4-2-1\">Should I update to Coolify 4.2.0 or 4.2.1?</h3>\n<p>Check the security advisory and release notes before changing production. The supplied advisory identifies 4.2.1 as the first patched release for the 4.2.x line. Another report discusses 4.2.0 for a different set of fixes. Use the supported stable release that covers your exposure and installation.</p>\n<h3 id=\"does-a-provider-snapshot-replace-a-coolify-backup\">Does a provider snapshot replace a Coolify backup?</h3>\n<p>No. A provider snapshot can help recover the server, but it does not prove that Coolify&#x27;s database, encryption key, persistent volumes, deployment credentials, and object-store access form a usable recovery set. Perform an isolated restoration check. Keep the snapshot with the application-aware backups.</p>\n<h3 id=\"what-if-the-dashboard-loads-but-applications-fail\">What if the dashboard loads but applications fail?</h3>\n<p>Treat that as a partial failure. Test the real hostname, then inspect proxy routing, DNS, firewall ports, certificates, application health, and logs. Preserve evidence before changing anything. After identifying whether the fault is in Coolify, the host, proxy, DNS, or application, choose the least destructive documented recovery path.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://github.com/coollabsio/coolify-docs/blob/main/content/docs/knowledge-base/php-security-advisory-2026.mdx\" target=\"_blank\" rel=\"noopener noreferrer\">coolify-docs/content/docs/knowledge-base/php-security-advisory-2026.mdx at main · coollabsio/coolify-docs · GitHub</a> (github.com)</li><li><a href=\"https://securityonline.info/coolify-cross-tenant-vulnerabilities-cve-2026-48739\" target=\"_blank\" rel=\"noopener noreferrer\">Coolify 4.2.0 Fixes 4 Flaws, CVE-2026-48739 Rated CVSS 9.9</a> (securityonline.info)</li><li><a href=\"https://www.massivegrid.com/blog/coolify-security-hardening\" target=\"_blank\" rel=\"noopener noreferrer\">Security Hardening Your Coolify Server: A Production-Ready Checklist | MassiveGRID</a> (massivegrid.com)</li><li><a href=\"https://www.sentinelone.com/vulnerability-database/cve-2026-84694\" target=\"_blank\" rel=\"noopener noreferrer\">CVE-2026-84694: Coolify RCE Vulnerability via SSH Commands</a> (sentinelone.com)</li></ul>"
  },
  {
    "id": "art-28",
    "slug": "dokploy-0-31-build-secrets-leak-fix",
    "title": "Dokploy 0.31 build secrets leak: fix, verify clean rebuild",
    "subtitle": "Fix a Dokploy 0.31 build-secret leak with an incident runbook for rotation, cache and registry cleanup, BuildKit mounts, and clean-build verification.",
    "excerpt": "Fix a Dokploy 0.31 build-secret leak by treating the credential as compromised. Preserve redacted evidence, rotate the credential, replace `ARG` or `ENV` use with a BuildKit secret mount when the active build path supports it, and rebuild from a clean boundary. A successful redeploy proves nothing by itself. Check logs, arguments, image history, metadata, layers, cache, registry artifacts, and running containers.",
    "description": "Fix a Dokploy 0.31 build-secret leak with an incident runbook for rotation, cache and registry cleanup, BuildKit mounts, and clean-build verification.",
    "keyword": "dokploy 0.31 build secrets leak fix",
    "category": "cybersecurity",
    "categoryLabel": "Cybersecurity",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Security & Systems Desk",
      "bio": "Practical Linux networking, container hardening, and zero-trust infrastructure playbooks."
    },
    "date": "2026-12-01",
    "displayDate": "Dec 1, 2026",
    "readingTime": "9 min read",
    "wordCount": 1924,
    "image": "https://tse1.mm.bing.net/th?q=Docker%20deployment%20security%20terminal&w=948&h=548&c=7",
    "imageAlt": "Dokploy Docker deployment security check verifying clean build secrets handling",
    "tags": [
      "Docker"
    ],
    "toc": [
      {
        "id": "treat-the-secret-as-compromised-before-investigating",
        "title": "Treat the secret as compromised before investigating",
        "level": 2
      },
      {
        "id": "trace-every-possible-exposure-point",
        "title": "Trace every possible exposure point",
        "level": 2
      },
      {
        "id": "replace-unsafe-build-inputs-with-a-secret-mount",
        "title": "Replace unsafe build inputs with a secret mount",
        "level": 2
      },
      {
        "id": "contain-contaminated-cache-images-and-containers",
        "title": "Contain contaminated cache, images, and containers",
        "level": 2
      },
      {
        "id": "verify-the-repair-with-a-disposable-canary",
        "title": "Verify the repair with a disposable canary",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "should-i-upgrade-dokploy-before-rotating-the-secret",
        "title": "Should I upgrade Dokploy before rotating the secret?",
        "level": 3
      },
      {
        "id": "are-docker-build-arguments-safe-if-i-delete-them-later",
        "title": "Are Docker build arguments safe if I delete them later?",
        "level": 3
      },
      {
        "id": "what-if-the-secret-appeared-only-in-a-failed-build-log",
        "title": "What if the secret appeared only in a failed build log?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Should I upgrade Dokploy before rotating the secret?",
        "answer": "Rotate or revoke the exposed credential before relying on an upgrade. A reported advisory names 0.31.1 as the patched version for its described issue, but an upgrade cannot erase secrets already copied into logs, caches, registries, or containers. Confirm that the advisory matches the incident. Check current Dokploy release guidance before changing production."
      },
      {
        "question": "Are Docker build arguments safe if I delete them later?",
        "answer": "No. An ARG or ENV value can enter image history, metadata, logs, or cache before you remove it. Use a BuildKit secret mount for the build step. Then inspect the resulting image and builder records. If the value was already used, rotate it before rebuilding."
      },
      {
        "question": "What if the secret appeared only in a failed build log?",
        "answer": "Treat it as compromised. A failed build can still send logs through Dokploy notifications, CI systems, email, chat, or shared log storage. Preserve the build identifier and access path without copying the value. Rotate the credential. Restrict or remove the affected log according to current Dokploy and log-provider controls."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">Fix a Dokploy 0.31 build-secret leak by treating the credential as compromised. Preserve redacted evidence, rotate the credential, replace <code>ARG</code> or <code>ENV</code> use with a BuildKit secret mount when the active build path supports it, and rebuild from a clean boundary. A successful redeploy proves nothing by itself. Check logs, arguments, image history, metadata, layers, cache, registry artifacts, and running containers.</p>\n<h2 id=\"treat-the-secret-as-compromised-before-investigating\">Treat the secret as compromised before investigating</h2>\n<p>Treat the secret as compromised first. A token may appear in build output, a failed-build notification, a Dockerfile ARG or ENV, image history, or a deployed image that still works after removal. If it appeared in a build log, assume anyone who could read that log may have obtained it. Later masking does not revoke the credential.</p>\n<p>Preserve enough evidence to identify the affected build, but never copy the value. Record the application, Dokploy version, build ID, commit or image digest, timestamps, builder, registry repository, deployment target, and exposure location. Keep the record access-controlled and redacted.</p>\n<ol><li>Pause automatic builds, webhooks, scheduled deployments, and registry pushes for the affected application. If the build system is shared and cannot isolate it, pause the shared job.</li><li>Record the locations and audiences of the logs without copying secret-bearing lines. Include Dokploy logs, email, chat, CI output, and incident systems.</li><li>List every credential the build could read. Include package-registry tokens, cloud keys, SSH keys, signing keys, database passwords, and API tokens.</li><li>Store and test a controlled replacement in the intended runtime or deployment path.</li><li>Revoke or rotate the old credential through its issuing system. Start with the credential that has the broadest access or greatest impact. Do not rebuild with the old value just to diagnose the incident.</li></ol>\n<p>If the secret was committed to Git, treat clones, forks, pull requests, CI workspaces, and repository caches as potentially exposed. Remove it from future revisions. Follow the repository provider’s current procedure for rewriting history and purging cached views. Rewriting history does not rotate the credential.</p>\n<p>If build-error or backup notifications were enabled and a build or backup failed, rotate the secrets for the affected application or database.</p>\n<h2 id=\"trace-every-possible-exposure-point\">Trace every possible exposure point</h2>\n<p>Check every place where the credential may remain. Dokploy 0.31 can use Dockerfile, Compose, Railpack, or a remote builder paths. Confirm the active path in your installation. Compare its controls with current Dokploy and Docker documentation. Do not assume a control or UI field from another release exists in 0.31.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Exposure point</th><th>Safe check</th><th>What the result proves</th></tr></thead><tbody><tr><td>Logs or notifications</td><td>Search access-controlled logs for a short fingerprint or label, not the value; review email and chat delivery</td><td>Readers of that output may have obtained the credential</td></tr><tr><td>Dockerfile inputs</td><td>Review the Dockerfile and build configuration for ARG and ENV</td><td>The value was supplied in a form that can persist in configuration or metadata</td></tr><tr><td>Image history</td><td>Inspect docker history --no-trunc IMAGE without copying sensitive output</td><td>A command or argument may contain the value</td></tr><tr><td>Image configuration</td><td>Inspect Config.Env and labels with sensitive fields redacted</td><td>The final image metadata may contain the value</td></tr><tr><td>Image layers</td><td>Export a disposable image and search extracted files without printing matches</td><td>A file may remain in an intermediate or final layer</td></tr><tr><td>Build cache</td><td>Review the active builder and cache configuration without exporting secret-bearing content</td><td>A cache record may preserve an unsafe result</td></tr><tr><td>Registry</td><td>Review tags, manifests, digests, attestations, retention copies, and access logs</td><td>Pushed artifacts may remain after a deployment is deleted</td></tr><tr><td>Running container</td><td>Inspect variable names, mounted files, process configuration, and writable application directories with values redacted</td><td>The old credential may still exist at runtime</td></tr></tbody></table></div>\n<p>Run local metadata checks only in a protected environment. Do not paste their output into a ticket or chat.</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker history --no-trunc IMAGE\ndocker image inspect IMAGE\ndocker buildx ls</code></pre></div>\n<p>Search for a fingerprint or marker, and report only counts and filenames. A positive result shows where the value existed. It does not show every reader. A negative local result does not clear a remote builder, registry, notification system, or running container.</p>\n<p>Dokploy’s exact build-secret fields, cache controls, and builder behavior for 0.31 require confirmation against current Dokploy documentation and release information. Available Dokploy material recommends build-time secrets instead of build arguments and environment variables because those inputs can persist in the image or build history.</p>\n<h2 id=\"replace-unsafe-build-inputs-with-a-secret-mount\">Replace unsafe build inputs with a secret mount</h2>\n<p>Use a BuildKit secret mount for sensitive build input. It makes the secret available to one build step without deliberately placing it in the resulting image or image history. Build arguments and environment variables can appear in metadata, logs, or cached records. Deleting a secret file later does not remove an earlier layer that contained it.</p>\n<p>Use a placeholder identifier. Make the package tool read the mounted file:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Dockerfile</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-dockerfile\"># syntax=docker/dockerfile:1\nFROM your-builder-image AS build\nWORKDIR /src\nCOPY . .\nRUN --mount=type=secret,id=PACKAGE_TOKEN \\\n    your-package-command --token-file /run/secrets/PACKAGE_TOKEN\n\nFROM your-runtime-image\nCOPY --from=build /src/output /app</code></pre></div>\n<p>The package command must support file-based input. Do not put the secret in a command line, write it into a configuration copied to the next stage, or print the mounted file.</p>\n<ol><li>Remove sensitive ARG and ENV declarations from the Dockerfile and Dokploy build variables. Keep ordinary build settings separate.</li><li>Confirm that the active builder uses BuildKit. Confirm that the Dokploy 0.31 path can pass a named secret mount. Check current Dokploy 0.31 documentation, release notes, and Docker builder documentation for the exact setting name and syntax.</li><li>If Dokploy exposes the required control, map a secret source to the Dockerfile id. Do not place its value in a command, repository file, ordinary build argument, or Dockerfile.</li><li>If the Dokploy 0.31 path cannot provide a verifiable secret mount, stop using that path for the credential. Use a separately controlled BuildKit builder or an external CI process that documents secret-mount support. Then have Dokploy deploy the resulting image.</li><li>Run a disposable canary build before changing production. If the canary cannot read the secret through the mount, stop. Do not fall back to ARG or ENV.</li></ol>\n<p>A reported Dokploy advisory names version 0.31.1 as the patched version for its described issue. It also recommends rotating anything that may have leaked. Confirm that the advisory’s scope matches this incident before treating an upgrade as the complete fix. The same advisory says an upgrade stops new leaks but does not remove secrets already present in emails, chat channels, or container logs.</p>\n<h2 id=\"contain-contaminated-cache-images-and-containers\">Contain contaminated cache, images, and containers</h2>\n<p>Contain every affected copy before cleanup. Keep the redacted incident record and a known-good rollback image. Deleting a Dokploy deployment does not prove that registry layers, remote cache records, notification copies, or files in an existing container are gone.</p>\n<ol><li>Mark affected image digests and tags as unsafe. Prevent their promotion or deployment. Use a rollback image only after checking that it was built without the exposed credential.</li><li>Stop reusing the affected local builder cache. For the repaired build, use the documented no-cache option or a new builder context when the unsafe instruction or its output could be cached.</li><li>Record the relevant local builder and cache state. Then clear only the records you identified. Broad pruning can remove unrelated rollback images and cache data.</li><li>Review remote BuildKit caches, shared runner caches, and registry-backed caches separately. Docker Engine cleanup does not automatically clean a remote builder.</li><li>Remove registry tags and manifests that point to contaminated images. Then review immutable digests, retention copies, vulnerability-scan archives, attestations, and audit logs. Registry deletion and retention behavior varies, so check the current rules for the registry in use.</li><li>Rebuild from clean source and push the result under a new digest. Record the old digest before removing or quarantining old artifacts.</li><li>Redeploy from the new digest. Replace old containers. Inspect their environment, mounted files, process arguments, and writable application directories for the old credential.</li><li>If any copy is found after the first rotation, revoke the credential again. Continue treating the affected image or cache as contaminated.</li></ol>\n<p>A no-cache build does not delete remote cache records or registry artifacts. If you cannot establish those cleanup boundaries, keep the credential revoked and do not promote the affected image.</p>\n<h2 id=\"verify-the-repair-with-a-disposable-canary\">Verify the repair with a disposable canary</h2>\n<p>Verify the repair with a disposable canary before production. Use a narrowly scoped canary credential or unique marker, not a production secret. The expected result is zero matches in logs, image metadata, layers, relevant cache records, registry artifacts, and the deployed canary container.</p>\n<ol><li>Create a canary credential with only the permission required by the build step. Record a fingerprint or unique marker separately, never the credential value.</li><li>Run the repaired Dockerfile through the exact Dokploy 0.31 path intended for production. Use a disposable application, image repository, and runtime target. Disable or isolate the old cache for this test.</li><li>Review build output with a non-printing search. Confirm that neither the credential nor command-line material that could reconstruct it appears.</li><li>Inspect docker history --no-trunc IMAGE and docker image inspect IMAGE, with sensitive fields redacted. The marker should be absent from commands, environment entries, labels, and other metadata.</li><li>Inspect the final image and, where the test process permits, its extracted layers. Report only match counts and path names. The expected match count is zero.</li><li>Review relevant local and remote cache records without exporting secret-bearing content. Confirm that the unsafe build was not reused and that the repaired build contains no marker.</li><li>Push the canary image to its disposable registry location. Check tags, manifests, digests, registry logs, attestations, and retention views without copying matched content. Remove the canary artifacts after recording the result.</li><li>Deploy the canary container. Inspect variable names, mounted files, process arguments, and application logs with values redacted. The secret should be available only during the required build step unless the application separately needs a rotated runtime credential.</li><li>Revoke the canary credential. After the canary passes, repeat the checks for the production rebuild. Promote only the new image digest.</li></ol>\n<p>If any check finds the marker, stop promotion. Revoke the canary credential, identify the retaining layer or system, and rebuild after fixing that path. If Dokploy 0.31 cannot provide a verifiable BuildKit secret mount, keep the sensitive build outside Dokploy. Give Dokploy only the clean image.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Document the affected build IDs, old and new image digests, rotated credentials, cache and registry actions, and canary results. Keep contaminated artifacts quarantined until your retention and incident policies allow removal. Then monitor the repaired path for secret-bearing output.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"should-i-upgrade-dokploy-before-rotating-the-secret\">Should I upgrade Dokploy before rotating the secret?</h3>\n<p>Rotate or revoke the exposed credential before relying on an upgrade. A reported advisory names 0.31.1 as the patched version for its described issue, but an upgrade cannot erase secrets already copied into logs, caches, registries, or containers. Confirm that the advisory matches the incident. Check current Dokploy release guidance before changing production.</p>\n<h3 id=\"are-docker-build-arguments-safe-if-i-delete-them-later\">Are Docker build arguments safe if I delete them later?</h3>\n<p>No. An <code>ARG</code> or <code>ENV</code> value can enter image history, metadata, logs, or cache before you remove it. Use a BuildKit secret mount for the build step. Then inspect the resulting image and builder records. If the value was already used, rotate it before rebuilding.</p>\n<h3 id=\"what-if-the-secret-appeared-only-in-a-failed-build-log\">What if the secret appeared only in a failed build log?</h3>\n<p>Treat it as compromised. A failed build can still send logs through Dokploy notifications, CI systems, email, chat, or shared log storage. Preserve the build identifier and access path without copying the value. Rotate the credential. Restrict or remove the affected log according to current Dokploy and log-provider controls.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://charlesjones.dev/blog/how-to-report-security-vulnerability-open-source\" target=\"_blank\" rel=\"noopener noreferrer\">A Failed Build Leaked My Secrets. Here&#x27;s How I Reported It as a CVE. | Charles Jones</a> (charlesjones.dev)</li><li><a href=\"https://docs.dokploy.com/docs/core/applications/build-type\" target=\"_blank\" rel=\"noopener noreferrer\">Build Type | Dokploy</a> (docs.dokploy.com)</li></ul>"
  },
  {
    "id": "art-29",
    "slug": "deploy-n8n-hetzner-coolify",
    "title": "Deploy n8n on Hetzner with Coolify, Recoverably",
    "subtitle": "Deploy n8n on Hetzner with Coolify, then verify HTTPS, persistence, backups, upgrades, webhooks, and recovery before relying on it in production.",
    "excerpt": "To deploy n8n on Hetzner with Coolify, start with one n8n container. Give it a persistent `/home/node/.n8n` volume, HTTPS, a fixed `N8N_ENCRYPTION_KEY`, and a backup you have restored successfully. Choose PostgreSQL when the installation is business-critical or likely to grow. Add queue mode when separate workers fit the workload. This guide covers deployment, testing, upgrades, and recovery.",
    "description": "Deploy n8n on Hetzner with Coolify, then verify HTTPS, persistence, backups, upgrades, webhooks, and recovery before relying on it in production.",
    "keyword": "deploy n8n on hetzner with coolify",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Automation & Infrastructure Desk",
      "bio": "Engineering guides focused on reliable self-hosted workflows, reverse proxies, and production diagnostics."
    },
    "date": "2026-11-29",
    "displayDate": "Nov 29, 2026",
    "readingTime": "9 min read",
    "wordCount": 1911,
    "image": "https://tse1.mm.bing.net/th?q=Hetzner%20cloud%20server%20Coolify%20deployment&w=948&h=548&c=7",
    "imageAlt": "Hetzner cloud server deploying recoverable self-hosted n8n with Coolify",
    "tags": [
      "n8n",
      "Coolify"
    ],
    "toc": [
      {
        "id": "choose-the-n8n-setup-before-opening-coolify",
        "title": "Choose the n8n setup before opening Coolify",
        "level": 2
      },
      {
        "id": "prepare-hetzner-dns-access-and-coolify",
        "title": "Prepare Hetzner, DNS, access, and Coolify",
        "level": 2
      },
      {
        "id": "deploy-n8n-with-durable-storage-https-and-correct-urls",
        "title": "Deploy n8n with durable storage, HTTPS, and correct URLs",
        "level": 2
      },
      {
        "id": "prove-the-deployment-works-before-calling-it-production-ready",
        "title": "Prove the deployment works before calling it production-ready",
        "level": 2
      },
      {
        "id": "back-up-restore-upgrade-and-troubleshoot-by-layer",
        "title": "Back up, restore, upgrade, and troubleshoot by layer",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "can-i-run-n8n-on-hetzner-with-one-container",
        "title": "Can I run n8n on Hetzner with one container?",
        "level": 3
      },
      {
        "id": "why-does-n8n-show-the-wrong-webhook-url",
        "title": "Why does n8n show the wrong webhook URL?",
        "level": 3
      },
      {
        "id": "will-a-coolify-redeploy-delete-my-n8n-workflows",
        "title": "Will a Coolify redeploy delete my n8n workflows?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Can I run n8n on Hetzner with one container?",
        "answer": "Yes. One container is a reasonable starting point for low-volume work. Its data directory must be persistent, the encryption key must stay fixed, HTTPS must be configured, and backups must be tested. Move to PostgreSQL when the instance is business-critical or the database needs a stronger growth path. Use queue mode when separate workers address a demonstrated workload or availability need."
      },
      {
        "question": "Why does n8n show the wrong webhook URL?",
        "answer": "Check DNS, the reverse-proxy scheme, forwarded headers, WEBHOOK_URL, N8N_PROTOCOL, N8N_HOST, and N8N_EDITOR_BASE_URL. Test the production URL from an external network. Correct DNS alone does not prove that n8n can construct the right callback URL."
      },
      {
        "question": "Will a Coolify redeploy delete my n8n workflows?",
        "answer": "It should not when the n8n data directory and, if used, PostgreSQL storage are attached to durable resources. A redeploy can still start an empty instance if the mount path or volume name changed. Verify the mounts before deployment. Then test a restart and redeploy without deleting persistent resources."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">To deploy n8n on Hetzner with Coolify, start with one n8n container. Give it a persistent <code>/home/node/.n8n</code> volume, HTTPS, a fixed <code>N8N_ENCRYPTION_KEY</code>, and a backup you have restored successfully. Choose PostgreSQL when the installation is business-critical or likely to grow. Add queue mode when separate workers fit the workload. This guide covers deployment, testing, upgrades, and recovery.</p>\n<h2 id=\"choose-the-n8n-setup-before-opening-coolify\">Choose the n8n setup before opening Coolify</h2>\n<p>Start with the smallest design that meets your workload and availability needs. A single container is easiest to operate, but it still needs durable storage and backups. PostgreSQL provides a separate database foundation. Queue mode separates the editor from workers, but it also needs Redis, PostgreSQL, shared settings, and more monitoring.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Setup</th><th>Use it when</th><th>You need to manage</th></tr></thead><tbody><tr><td>Single n8n container</td><td>Personal automations and low volume</td><td>Persistent n8n data, encryption key, backups</td></tr><tr><td>n8n with PostgreSQL</td><td>Business workflows or a larger database workload</td><td>PostgreSQL storage, credentials, backups, compatibility</td></tr><tr><td>Queue mode</td><td>Heavy or bursty executions or separate workers</td><td>Redis, workers, PostgreSQL, shared configuration, monitoring</td></tr></tbody></table></div>\n<p>For a first deployment, use one n8n container unless the workflows already justify PostgreSQL. SQLite can work for a small installation. However, it keeps more of the system inside the application container. Queue mode changes the architecture. It does not improve every installation automatically.</p>\n<p>Before creating credentials, generate a strong N8N_ENCRYPTION_KEY. Store it in a password manager or protected secret store. Keep the same key through restarts, redeployments, restores, and upgrades. n8n uses it to protect stored credentials. A database can survive while those credentials become unusable if the key changes.</p>\n<h2 id=\"prepare-hetzner-dns-access-and-coolify\">Prepare Hetzner, DNS, access, and Coolify</h2>\n<p>Before installation, prepare your Hetzner account, SSH key, domain, and hostname. Choose a current server size that can run Coolify, n8n, the selected database, and other services. Product prices, locations, resource sizes, images, and Coolify requirements can change. Check the current Hetzner product pages and Coolify documentation. Use a Linux release currently supported by Coolify.</p>\n<ol><li>Create the Hetzner server with an SSH key. Keep a separate administrative key for recovery. Record the server&#x27;s public IP.</li><li>Point a DNS A record, such as n8n.example.com, to the server&#x27;s public IPv4 address. Add an AAAA record only if IPv6 is configured and reachable through the whole path. Wait for the record to resolve before requesting HTTPS.</li><li>Restrict the host firewall to the ports you need. Allow SSH for administration and HTTP and HTTPS for certificates and web traffic. Keep PostgreSQL and Redis private. Review Hetzner&#x27;s network firewall, Docker&#x27;s published ports, and Coolify&#x27;s proxy rules together. Do not open every port by habit.</li><li>Connect over SSH and apply the operating-system updates recommended for the chosen distribution. Do not change Docker networking or disable SSH protections unless you understand the effect on Coolify and its proxy.</li><li>Install Coolify using the current procedure in its official documentation. When installation finishes, it displays the dashboard URL. Open it, create the administrator account, and attach the server. Installation commands and screen names can change, so do not reuse an old blog command. The retrieved Coolify walkthrough also tells the operator to use the displayed URL and create the admin account.</li><li>Confirm that Coolify can reach the server and that its proxy is running. A healthy Coolify deployment does not prove that the public application route works.</li></ol>\n<h2 id=\"deploy-n8n-with-durable-storage-https-and-correct-urls\">Deploy n8n with durable storage, HTTPS, and correct URLs</h2>\n<p>Deploy n8n through Coolify with durable storage and the public HTTPS settings in place. Create a Coolify project, then add n8n as a service or Docker Compose application. Before deployment, set the encryption key, public webhook URL, image version, volume, and domain. These settings determine whether the instance survives redeployments and creates usable callback URLs.</p>\n<ol><li>Create a Coolify project for this installation. Add n8n as a service or Compose application. Give it a clear name so its logs and backups are easy to identify.</li><li>Attach a persistent volume to n8n&#x27;s data directory, normally /home/node/.n8n for the official image. Match the mount path in the current Coolify template. This directory holds file-based n8n data, including workflows, credentials, execution data, and local instance configuration. A redeploy without an attached volume can start an apparently healthy but empty instance.</li><li>Add these stable environment values in Coolify before the first launch. Use the hostname and HTTPS scheme you will publish:</li></ol>\n<ul><li>N8N_HOST=n8n.example.com</li><li>N8N_PROTOCOL=https</li><li>N8N_PORT=5678</li><li>WEBHOOK_URL=https://n8n.example.com/</li><li>N8N_EDITOR_BASE_URL=https://n8n.example.com/</li><li>N8N_ENCRYPTION_KEY=&lt;your-generated-secret&gt;</li><li>GENERIC_TIMEZONE=&lt;your-IANA-timezone&gt;</li></ul>\n<p>Variables and their behavior can change between versions. Check the current n8n environment-variable reference and the values supplied by the Coolify template. Do not put the encryption key in a public Compose file. Do not change it after credentials are in use.</p>\n<ol start=\"4\"><li>Configure the Coolify domain for the service. Enable HTTPS through its proxy. Request the certificate only after DNS points to the server and the required ports are reachable. The proxy can be Traefik, Caddy, or another supported component, depending on the Coolify installation. Use the settings exposed by that installation.</li><li>If you chose PostgreSQL, create it as a separate durable resource or define it in the same Compose stack. Configure n8n with the database type, host, port, database name, user, and password specified by the current n8n documentation. Mount PostgreSQL storage separately from n8n storage. Keep the database on a private network. Back up both the database and n8n&#x27;s data directory. With PostgreSQL, workflows, credentials, and execution records are held in the configured database. The n8n directory and encryption key still matter operationally.</li><li>If you chose queue mode, add Redis, PostgreSQL, and at least one worker according to the current n8n deployment documentation. Give the editor and workers compatible settings, including the same encryption key. Keep their data services private. Plan for worker logs, Redis, database backups, and failure recovery before switching modes.</li><li>Deploy and inspect the n8n, proxy, and database logs. Open the public HTTPS address in a private browser window. You should see the n8n login page at the intended hostname, without a certificate warning or redirect to an internal address.</li></ol>\n<h2 id=\"prove-the-deployment-works-before-calling-it-production-ready\">Prove the deployment works before calling it production-ready</h2>\n<p>Test the deployment from outside the server&#x27;s network where possible. These checks show whether the application works, rather than merely whether its container runs. Test the public URL, login, workflows, webhooks, credentials, persistence, and any queue components before calling the deployment production-ready.</p>\n<ol><li>Open the HTTPS URL. Confirm the certificate hostname, redirect behavior, and editor URL.</li><li>Log in and create a small test workflow. Run it manually and confirm that the execution appears in n8n. With PostgreSQL, check the database logs for a successful connection. Do not assume the application used the intended database.</li><li>Create a webhook workflow and call its production webhook URL from an external network. Confirm that the expected workflow receives the request. Use the production URL shown by n8n, not only the browser domain. If the URL is wrong, compare DNS, WEBHOOK_URL, N8N_PROTOCOL, forwarded headers, and the proxy route.</li><li>Run a test outbound action. This checks the required egress connection and whether the stored credential decrypts correctly.</li><li>Restart the n8n container through Coolify. Log in, open the workflow, inspect its credentials, and run it again. This checks the current volume and encryption key. It is not a backup test.</li><li>Redeploy without deleting persistent resources. Confirm that workflows, credentials, execution history, and public URLs remain intact. If the editor is empty, stop. Identify the detached or newly named volume or database before recreating anything.</li><li>If queue mode is enabled, check Redis connectivity, worker registration, worker logs, execution pickup, and failure behavior separately. An available editor does not prove that workers process jobs.</li></ol>\n<h2 id=\"back-up-restore-upgrade-and-troubleshoot-by-layer\">Back up, restore, upgrade, and troubleshoot by layer</h2>\n<p>Protect the storage used by the deployment and test recovery separately. For a file-based installation, back up the persistent n8n directory. For PostgreSQL, create consistent database backups and protect the n8n volume too. Keep copies away from the Hetzner server, such as on S3-compatible storage. Store the encryption key in disaster-recovery records with protection separate from ordinary application files.</p>\n<p>A successful backup job proves only that data was copied. Restore it to a separate Coolify project or isolated server. Confirm that workflows open, credentials decrypt with the original key, executions behave normally, and a webhook runs. Do not perform the first restore test during an outage.</p>\n<p>For an upgrade, first record the current n8n image version. Then confirm a recent backup and read the current n8n release notes. If the workflows matter, test the new version separately. Upgrade one component at a time when possible. Keep the previous image version available. Do not remove volumes during the change.</p>\n<p>If a migration fails or credentials cannot decrypt, stop the rollout. Preserve logs and the current data before attempting recovery.</p>\n<p>Restore the database and n8n storage to an isolated target before deciding whether to roll back. Treat rollback as a tested recovery procedure. Do not use it as a reason to delete the current deployment.</p>\n<p>Troubleshoot from the outside in:</p>\n<ul><li><strong>DNS:</strong> Check the record from an external network. Confirm that it reaches the intended server. Check that stale proxy or IPv6 records are not sending traffic elsewhere.</li><li><strong>TLS and proxy:</strong> Check the certificate hostname, port reachability, proxy route, and Coolify proxy logs. A green Coolify state does not guarantee a working public route.</li><li><strong>Application:</strong> Read the n8n container logs. Compare the effective environment values with the public hostname. Check protocol, port, URL settings, timezone, and encryption key.</li><li><strong>Storage:</strong> Inspect the mounted path and volume name. An empty editor after redeployment usually indicates a missing, newly named, or incorrectly mounted volume.</li><li><strong>Database:</strong> Check hostnames, credentials, network membership, migrations, and PostgreSQL logs. Keep the database unexposed while testing.</li><li><strong>Webhooks:</strong> Test from an external network. Inspect the production URL and verify that the workflow is active. Loading the editor does not test inbound webhook delivery.</li><li><strong>Queue mode:</strong> Check Redis, worker registration, shared encryption settings, and worker logs. The editor and workers need compatible settings.</li></ul>\n<p>When the failing layer is unclear, do not change several settings at once. Capture the current configuration, logs, and backup state. Then isolate one connection at a time.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>The practical baseline is a pinned n8n container, a durable data volume, a documented encryption key, correct HTTPS URL settings, and backups that passed a separate restore. Add PostgreSQL or queue mode when the workload or availability requirement justifies the extra services. Before calling the deployment ready, verify the public webhook, restart persistence, credential decryption, database behavior, and recovery procedure. Do not rely only on Coolify&#x27;s green status.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"can-i-run-n8n-on-hetzner-with-one-container\">Can I run n8n on Hetzner with one container?</h3>\n<p>Yes. One container is a reasonable starting point for low-volume work. Its data directory must be persistent, the encryption key must stay fixed, HTTPS must be configured, and backups must be tested. Move to PostgreSQL when the instance is business-critical or the database needs a stronger growth path. Use queue mode when separate workers address a demonstrated workload or availability need.</p>\n<h3 id=\"why-does-n8n-show-the-wrong-webhook-url\">Why does n8n show the wrong webhook URL?</h3>\n<p>Check DNS, the reverse-proxy scheme, forwarded headers, <code>WEBHOOK_URL</code>, <code>N8N_PROTOCOL</code>, <code>N8N_HOST</code>, and <code>N8N_EDITOR_BASE_URL</code>. Test the production URL from an external network. Correct DNS alone does not prove that n8n can construct the right callback URL.</p>\n<h3 id=\"will-a-coolify-redeploy-delete-my-n8n-workflows\">Will a Coolify redeploy delete my n8n workflows?</h3>\n<p>It should not when the n8n data directory and, if used, PostgreSQL storage are attached to durable resources. A redeploy can still start an empty instance if the mount path or volume name changed. Verify the mounts before deployment. Then test a restart and redeploy without deleting persistent resources.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://ranksquire.com/2026/02/22/n8n-self-hosted-tutorial-coolify-docker\" target=\"_blank\" rel=\"noopener noreferrer\">N8n Self-Hosted Tutorial On Coolify 2026: Step-by-Step</a> (ranksquire.com)</li></ul>"
  },
  {
    "id": "art-30",
    "slug": "how-many-docker-apps-4gb-ram-vps",
    "title": "How Many Docker Apps on a 4GB RAM VPS?",
    "subtitle": "How many Docker apps can a 4GB RAM VPS run reliably? Use workload ranges, memory budgets, live measurements, and safe tests before adding services.",
    "excerpt": "A 4 GB RAM VPS can often run about 4–8 lightweight Docker containers, 2–4 ordinary web or API services, or 1–2 memory-heavy workloads. These are workload-based planning heuristics, not promises: the safe number depends on peak RAM, CPU, disk use, traffic, backups, and recovery headroom.",
    "description": "How many Docker apps can a 4GB RAM VPS run reliably? Use workload ranges, memory budgets, live measurements, and safe tests before adding services.",
    "keyword": "how many docker apps on 4gb ram vps",
    "category": "gadgets",
    "categoryLabel": "Gadgets & Technology",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Hardware & Homelab Desk",
      "bio": "Mini-PC sizing, virtualization architecture, and reliable homelab storage planning."
    },
    "date": "2026-11-28",
    "displayDate": "Nov 28, 2026",
    "readingTime": "6 min read",
    "wordCount": 1359,
    "image": "https://tse1.mm.bing.net/th?q=Docker%20containers%20on%20VPS%20server%20photo&w=948&h=548&c=7",
    "imageAlt": "Docker containers running on a 4GB RAM VPS server",
    "tags": [
      "Docker"
    ],
    "toc": [
      {
        "id": "so-how-many-docker-apps-fit-on-a-4-gb-vps",
        "title": "So, how many Docker apps fit on a 4 GB VPS?",
        "level": 2
      },
      {
        "id": "turn-4-gb-into-a-usable-capacity-budget",
        "title": "Turn 4 GB into a usable capacity budget",
        "level": 2
      },
      {
        "id": "classify-the-apps-before-you-count-them",
        "title": "Classify the apps before you count them",
        "level": 2
      },
      {
        "id": "measure-the-running-stack-and-add-one-service-safely",
        "title": "Measure the running stack and add one service safely",
        "level": 2
      },
      {
        "id": "know-when-the-vps-is-overloaded-not-merely-busy",
        "title": "Know when the VPS is overloaded, not merely busy",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "does-swap-make-it-safe-to-run-more-docker-apps",
        "title": "Does swap make it safe to run more Docker apps?",
        "level": 3
      },
      {
        "id": "should-postgresql-and-redis-count-as-docker-apps",
        "title": "Should PostgreSQL and Redis count as Docker apps?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Does swap make it safe to run more Docker apps?",
        "answer": "No. Swap does not make it safe to run more Docker apps. It may prevent an immediate crash during a short memory burst, but sustained use is much slower than RAM. It can cause timeouts, high load, and database trouble. Monitor realistic workloads, then upgrade or remove services when the host relies on swap regularly."
      },
      {
        "question": "Should PostgreSQL and Redis count as Docker apps?",
        "answer": "Yes. Count PostgreSQL and Redis as Docker apps. Also count reverse proxies, monitoring, and every other container against the same 4 GB host budget. These services may support several visible apps, but they still consume memory, CPU, disk, and recovery space. Three web apps plus PostgreSQL is not equivalent to four idle web containers."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">A 4 GB RAM VPS can often run about 4–8 lightweight Docker containers, 2–4 ordinary web or API services, or 1–2 memory-heavy workloads. These are workload-based planning heuristics, not promises: the safe number depends on peak RAM, CPU, disk use, traffic, backups, and recovery headroom.</p>\n<h2 id=\"so-how-many-docker-apps-fit-on-a-4-gb-vps\">So, how many Docker apps fit on a 4 GB VPS?</h2>\n<p>A 4 GB VPS has no fixed Docker app count. You can often start with 4–8 lightweight containers, 2–4 ordinary services, or 1–2 heavy workloads. The right number depends on peak memory, CPU, disk use, traffic, backups, and recovery space. Measure your own stack before treating any range as safe.</p>\n<p>An idle reverse proxy and PostgreSQL can use resources in very different ways. A quiet service may still spike during startup, imports, indexing, uploads, or image processing.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Workload</th><th>Cautious starting point</th></tr></thead><tbody><tr><td>Lightweight web services or small APIs</td><td>4–8 containers</td></tr><tr><td>Typical production apps with shared services</td><td>2–4 apps</td></tr><tr><td>Databases, search, queues, or media processing</td><td>1–2 major workloads</td></tr></tbody></table></div>\n<p>Use these figures to plan a first deployment, not to promise uptime. One published example reports running eight Docker containers on 4 GB. That is an individual workload report, not a transferable limit. Another VPS guide treats 4 GB as a starting size for multiple services with monitoring. It recommends 8 GB for more headroom. Your own peak measurements are the better decision rule.</p>\n<figure class=\"article-inline-figure\"><img src=\"https://tse1.mm.bing.net/th?q=VPS%20server%20running%20Docker%20containers&amp;w=624&amp;h=352&amp;c=7\" alt=\"A VPS server viewed on a desk with Docker containers running on it.\" width=\"624\" height=\"352\" loading=\"lazy\" referrerpolicy=\"no-referrer\"><figcaption>A VPS server viewed on a desk with Docker containers running on it.</figcaption></figure>\n<h2 id=\"turn-4-gb-into-a-usable-capacity-budget\">Turn 4 GB into a usable capacity budget</h2>\n<p>Your containers cannot use all 4 GB. Linux, system services, Docker Engine, filesystem cache, monitoring, logging, and traffic bursts also need room. As a planning heuristic, leave about 1–1.5 GiB uncommitted. Treat roughly 2.5–3 GiB as the initial container budget, including temporary peaks. The exact split depends on the image, kernel, provider, and monitoring stack.</p>\n<p>A VPS guide uses about 512 MB for the operating system on a 2 GB plan. That figure is a reference point, not a universal 4 GB allocation.</p>\n<p>Say you run Caddy or Nginx, PostgreSQL, Redis, Prometheus, Grafana, and three small web apps. PostgreSQL and Redis are shared dependencies, not free infrastructure. Prometheus and Grafana also consume resources, and the reverse proxy still counts. Every container draws from the same host budget, whether or not you think of it as a user-facing app.</p>\n<p>Keep space for image pulls, rebuilds, migrations, backups, and log growth. Those jobs can compete with live traffic. A quiet dashboard does not show whether the VPS can recover from a short spike. Check the current Docker Engine and Compose documentation for the resource-limit syntax supported by your installed versions. Defaults and provider-specific limits can change.</p>\n<h2 id=\"classify-the-apps-before-you-count-them\">Classify the apps before you count them</h2>\n<p>Start by classifying each app by its resource pattern. Lightweight stateless services are usually the easiest fit. Small APIs, webhooks, dashboards, and reverse proxies may stay idle much of the time, especially with modest traffic. Heavy databases, search tools, queues, and processing jobs need a smaller count.</p>\n<p>Docker itself does not make an application’s workload smaller. It packages and isolates the process, while the VPS still supplies the same finite RAM, CPU, and disk.</p>\n<p>The estimate becomes less reliable when a service keeps a large working set in memory or creates bursts. PostgreSQL can need memory for caches and queries. Redis keeps data in RAM by design, and search tools can use substantial heap while indexing. Queues can grow as messages accumulate. Media conversion, image processing, compilation, and database imports can consume CPU, RAM, and disk at the same time.</p>\n<p>Storage can become the first limit. A full disk can block writes, updates, logs, or database recovery even when RAM looks acceptable. CPU matters too. A service can fit in memory while making every other app slow on a small VPS. A restart loop may indicate a configuration or dependency problem rather than too many apps.</p>\n<figure class=\"article-inline-figure\"><img src=\"https://tse1.mm.bing.net/th?q=Docker%20containers%20with%20PostgreSQL%20Redis%20server&amp;w=624&amp;h=352&amp;c=7\" alt=\"A server workspace showing Docker containers alongside PostgreSQL and Redis services.\" width=\"624\" height=\"352\" loading=\"lazy\" referrerpolicy=\"no-referrer\"><figcaption>A server workspace showing Docker containers alongside PostgreSQL and Redis services.</figcaption></figure>\n<h2 id=\"measure-the-running-stack-and-add-one-service-safely\">Measure the running stack and add one service safely</h2>\n<p>Measure your current stack before adding another service. Check it during normal traffic and during the task most likely to create a spike. Compare the new service with that baseline, then keep enough host capacity for recovery. This process helps you add one container without mistaking a quiet period for safe capacity.</p>\n<p>Docker’s docker stats reports container usage, and docker system df shows Docker disk consumption. Pair those commands with host-level checks:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker stats --no-stream\nfree -h\nuptime\ndf -h\ndocker system df\nswapon --show</code></pre></div>\n<p>Check restarts and recent logs as well:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker ps --format &#x27;table {{.Names}}\\t{{.Status}}&#x27;\ndocker compose ps\ndocker compose logs --tail=100</code></pre></div>\n<p>Use this sequence when testing a new service:</p>\n<ol><li>Confirm current backups, available disk space, and a rollback path.</li><li>Record the existing containers’ RAM, CPU, disk, swap, restarts, and host pressure during normal traffic.</li><li>Start only the new container with a tested Compose configuration and an appropriate memory limit.</li><li>Exercise its real workload, such as imports, indexing, uploads, builds, or representative requests.</li><li>Compare the results with the baseline. Remove the new service if host memory stays near exhaustion, swap activity remains high, latency rises, or existing containers restart.</li></ol>\n<p>Compose resource settings can limit a container, but a limit cannot create RAM that the VPS lacks. Use the syntax documented for your installed Compose version. Leave room below the host limit so Linux can handle a spike and recover. A cap set too low can also make the application fail. Check the application’s behavior instead of treating any limit as automatically safe.</p>\n<h2 id=\"know-when-the-vps-is-overloaded-not-merely-busy\">Know when the VPS is overloaded, not merely busy</h2>\n<p>The VPS is overloaded when pressure repeats or affects service health. Warning signs include an OOM kill, unexplained container restart, rising request latency, sustained swap activity, high load, or a disk nearing capacity. Check logs, compare container peaks with host memory and CPU, and separate one brief spike from an ongoing capacity problem.</p>\n<p>Check kernel and service logs for OOM-killer messages. Then compare container peaks with host memory and CPU. One brief spike may be tolerable; repeated pressure is a capacity problem.</p>\n<p>Swap can soften a short burst, but it cannot turn insufficient RAM into safe capacity. Sustained swapping is much slower than RAM. It may cause timeouts, especially for databases. Treat swap as emergency breathing room, not application RAM.</p>\n<p>If the stack is too large, work through these options:</p>\n<ul><li>Find the highest-peak container and reduce unnecessary workers, caches, or retention.</li><li>Apply sensible container memory and CPU limits after checking the application’s behavior.</li><li>Move builds, backups, indexing, or media jobs away from busy periods.</li><li>Remove an optional service if pressure continues.</li><li>Upgrade the VPS when normal peaks leave little recovery headroom or tuning harms performance.</li></ul>\n<p>If a test causes restarts, OOM kills, or persistent swap pressure, remove the new service instead of waiting for the host to settle. Save configuration and confirm backups before changing production services.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Start with 4–8 lightweight containers as a cautious planning range, or less for databases, search, media processing, and other burst-heavy workloads. Then replace the estimate with measurements from your actual Compose stack, shared services, peak jobs, and recovery tasks. Upgrade when pressure repeats; tuning should reduce risk, not hide it.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"does-swap-make-it-safe-to-run-more-docker-apps\">Does swap make it safe to run more Docker apps?</h3>\n<p>No. Swap does not make it safe to run more Docker apps. It may prevent an immediate crash during a short memory burst, but sustained use is much slower than RAM. It can cause timeouts, high load, and database trouble. Monitor realistic workloads, then upgrade or remove services when the host relies on swap regularly.</p>\n<h3 id=\"should-postgresql-and-redis-count-as-docker-apps\">Should PostgreSQL and Redis count as Docker apps?</h3>\n<p>Yes. Count PostgreSQL and Redis as Docker apps. Also count reverse proxies, monitoring, and every other container against the same 4 GB host budget. These services may support several visible apps, but they still consume memory, CPU, disk, and recovery space. Three web apps plus PostgreSQL is not equivalent to four idle web containers.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://www.xda-developers.com/run-docker-containers-on-4-gb-ram-at-high-performance\" target=\"_blank\" rel=\"noopener noreferrer\">I run 8 Docker containers on 4GB of RAM, and performance is flawless</a> (xda-developers.com)</li><li><a href=\"https://www.ramnode.com/guides/series/docker-kubernetes/docker-fundamentals\" target=\"_blank\" rel=\"noopener noreferrer\">Docker Fundamentals on a VPS | Docker &amp; Kubernetes Series Part 1</a> (ramnode.com)</li></ul>"
  },
  {
    "id": "art-31",
    "slug": "install-coolify-hostinger-vps",
    "title": "Install Coolify on a Hostinger VPS: Verify It’s Ready",
    "subtitle": "Install Coolify on a Hostinger VPS, then verify Docker, ports, DNS, HTTPS, storage, and recovery checks before deploying, with clear troubleshooting steps.",
    "excerpt": "To install Coolify on a Hostinger VPS, use a currently supported Linux image with root-capable SSH access, prepare the Hostinger and VPS firewalls without closing SSH, and run the installer published in Coolify’s current official documentation. Then verify Docker, Coolify services, dashboard access, DNS, HTTPS, and persistent storage before deploying an application. This guide assumes a fresh VPS rather than a server already carrying production workloads.",
    "description": "Install Coolify on a Hostinger VPS, then verify Docker, ports, DNS, HTTPS, storage, and recovery checks before deploying, with clear troubleshooting steps.",
    "keyword": "install coolify hostinger vps",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Cloud & Routing Desk",
      "bio": "Troubleshooting guides for reverse proxies, TLS routing, and self-hosted PaaS deployments."
    },
    "date": "2026-11-27",
    "displayDate": "Nov 27, 2026",
    "readingTime": "9 min read",
    "wordCount": 1885,
    "image": "https://tse1.mm.bing.net/th?q=Coolify%20dashboard%20on%20Hostinger%20VPS&w=948&h=548&c=7",
    "imageAlt": "Coolify control panel installed and verified on a Hostinger VPS",
    "tags": [
      "Coolify",
      "Docker"
    ],
    "toc": [
      {
        "id": "what-you-need-before-starting",
        "title": "What you need before starting",
        "level": 2
      },
      {
        "id": "prepare-the-hostinger-vps-and-install-coolify",
        "title": "Prepare the Hostinger VPS and install Coolify",
        "level": 2
      },
      {
        "id": "verify-the-dashboard-server-registration-and-storage",
        "title": "Verify the dashboard, server registration, and storage",
        "level": 2
      },
      {
        "id": "connect-the-domain-dns-and-https",
        "title": "Connect the domain, DNS, and HTTPS",
        "level": 2
      },
      {
        "id": "troubleshoot-by-layer",
        "title": "Troubleshoot by layer",
        "level": 2
      },
      {
        "id": "prove-the-vps-is-ready-for-its-first-deployment",
        "title": "Prove the VPS is ready for its first deployment",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "can-i-install-coolify-on-any-hostinger-vps-image",
        "title": "Can I install Coolify on any Hostinger VPS image?",
        "level": 3
      },
      {
        "id": "why-does-the-coolify-dashboard-open-by-ip-but-not-by-domain",
        "title": "Why does the Coolify dashboard open by IP but not by domain?",
        "level": 3
      },
      {
        "id": "what-should-i-do-if-coolify-says-no-server-is-available",
        "title": "What should I do if Coolify says no server is available?",
        "level": 3
      }
    ],
    "faqs": [
      {
        "question": "Can I install Coolify on any Hostinger VPS image?",
        "answer": "No. Use an operating system and server size supported by the current Coolify documentation, then confirm that the Hostinger image is clean and provides the required administrative access. Leave room for Docker builds, applications, databases, logs, and persistent storage; Hostinger plan names and available images can change."
      },
      {
        "question": "Why does the Coolify dashboard open by IP but not by domain?",
        "answer": "That usually separates the installation from the DNS path. Check that the domain’s A record points to the VPS, remove an incorrect AAAA record, and confirm that both Hostinger and VPS firewalls allow the required web traffic. Test DNS before changing Coolify settings or requesting a TLS certificate."
      },
      {
        "question": "What should I do if Coolify says no server is available?",
        "answer": "Check the server entry in the dashboard, then verify Docker access and running Coolify containers on the VPS. Inspect firewall rules, outbound connectivity, system time, and the required agent or API path next. A visible dashboard proves only that the web interface responds; it does not prove that the registered server, Docker daemon, or deployment path is healthy."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">To install Coolify on a Hostinger VPS, use a currently supported Linux image with root-capable SSH access, prepare the Hostinger and VPS firewalls without closing SSH, and run the installer published in Coolify’s current official documentation. Then verify Docker, Coolify services, dashboard access, DNS, HTTPS, and persistent storage before deploying an application. This guide assumes a fresh VPS rather than a server already carrying production workloads.</p>\n<h2 id=\"what-you-need-before-starting\">What you need before starting</h2>\n<p>Use a Hostinger VPS plan that meets Coolify’s current system requirements and leaves capacity for applications, builds, databases, logs, Docker images, and persistent volumes. Plan names, prices, included resources, available images, and promotional terms can change, so check the current Hostinger plan page and Coolify’s official requirements before creating the server.</p>\n<p>Confirm these prerequisites in the Hostinger panel:</p>\n<ul><li>A public IPv4 address. Record any IPv6 address separately.</li><li>An operating system currently supported by Coolify. Ubuntu is commonly used, but the supported release can change.</li><li>Root access, or another account with the administrative privileges required by the current installer.</li><li>An attached SSH public key, the initial username, and the SSH port.</li><li>Enough disk space for images, build caches, logs, application data, and backups.</li><li>The location of Hostinger’s network firewall, if it is available for your VPS plan.</li><li>A recovery route, such as the Hostinger console, before you change firewall or hostname settings.</li></ul>\n<p>Choose a hostname such as coolify.example.com, but keep the VPS IP as your first recovery address. Plan an A record pointing the hostname to the VPS IPv4 address. Add an AAAA record only when IPv6 is configured and reachable end to end; an incorrect IPv6 record can make some visitors fail even when IPv4 works.</p>\n<p>Before running anything, open Coolify’s current official installation page. Check the supported operating systems, prerequisites, required ports, installer source, and release information on the day of installation. The installer command and service layout can change, so do not copy a one-line command from an older guide.</p>\n<h2 id=\"prepare-the-hostinger-vps-and-install-coolify\">Prepare the Hostinger VPS and install Coolify</h2>\n<p>Make one change at a time and verify it before moving on. Keep the current SSH session open while changing firewall or hostname settings. A second SSH session, the Hostinger console, or another documented recovery path gives you a way back if the first connection is blocked.</p>\n<ol><li>Open the VPS details in Hostinger and confirm the public IP, operating-system image, root access, attached SSH key, SSH port, and firewall settings. Allow SSH from your own source address if Hostinger supports source restrictions. Leave the provider console or recovery option available.</li><li>Connect over SSH using the original IP or hostname. Confirm that the account has the administrative access required for the installation.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">ssh root@YOUR_VPS_IP\nwhoami\nhostname\nsudo -v</code></pre></div>\n<p>The connection should complete without a timeout. whoami should show the expected account, and sudo -v should finish without an authentication or permission error. If the account or privileges are wrong, stop here and correct access before changing the server.</p>\n<ol start=\"3\"><li>Update the operating system with the package commands appropriate to the selected distribution. Do not use Ubuntu commands on another image. After updating, open a second SSH session and confirm that access still works before closing the first one.</li><li>Set the hostname using the method documented for the selected operating system. Reconnect through the recorded IP or hostname and check that the new name works. Stop if the change affects SSH, sudo, or name resolution.</li><li>Configure both firewall layers conservatively: the Hostinger firewall and the firewall inside the VPS, if one is enabled. Keep SSH open and permit only the web traffic and other ports listed in Coolify’s current documentation for this installation. Do not expose database, Docker, or internal application ports unless a specific application requires it. Do not disable a firewall as a first troubleshooting step.</li><li>Return to Coolify’s official installation page and inspect the installer source, supported release, command, and prerequisites. Copy the currently published command exactly from that page and run it as the required administrative account. Watch the output for errors; a returned shell prompt alone does not prove that installation completed.</li><li>Check Docker and the running containers after the installer finishes.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker version\ndocker ps --format &#x27;table {{.Names}}\\t{{.Status}}\\t{{.Ports}}&#x27;\nss -lntup</code></pre></div>\n<p>Docker should respond, Coolify-related containers should show running statuses, and the listening sockets should match the access path documented for the installed release. Container names and service layouts can change, so use the names and ports shown by this installation rather than expecting permanent defaults.</p>\n<figure class=\"article-inline-figure\"><img src=\"https://tse1.mm.bing.net/th?q=Coolify%20installer%20terminal%20on%20Hostinger%20VPS&amp;w=624&amp;h=352&amp;c=7\" alt=\"A terminal on a Hostinger VPS displays the Coolify installation command and server output.\" width=\"624\" height=\"352\" loading=\"lazy\" referrerpolicy=\"no-referrer\"><figcaption>A terminal on a Hostinger VPS displays the Coolify installation command and server output.</figcaption></figure>\n<h2 id=\"verify-the-dashboard-server-registration-and-storage\">Verify the dashboard, server registration, and storage</h2>\n<ol start=\"8\"><li>Open the dashboard at the address shown by the installer or in the current Coolify documentation. Test the VPS IP first. If the IP works but the hostname does not, treat that as a DNS problem rather than proof that Coolify is broken. Complete the initial account setup with a unique password stored in a password manager.</li><li>Open the dashboard’s Servers or Resources view. The local VPS should appear connected or available, with Docker access and resource information. A working login page proves only that the web interface responds; it does not prove that the registered server or Docker daemon is healthy.</li><li>Inspect the dashboard and Docker status for repeated restart loops, permission errors, failed health checks, and port-binding conflicts. Save relevant output before making another change.</li><li>Create a small test resource only if you can remove it safely. Attach a named persistent volume, write a test file or application state, restart the resource, and confirm that the data remains. This checks persistence rather than just container startup.</li></ol>\n<h2 id=\"connect-the-domain-dns-and-https\">Connect the domain, DNS, and HTTPS</h2>\n<ol start=\"12\"><li>After the dashboard works by IP, create the DNS record for the chosen hostname. An A record such as coolify.example.com should point to the VPS IPv4 address. Add an AAAA record only if IPv6 is correctly configured and reachable.</li><li>Check DNS from your computer and from the VPS with a DNS lookup tool. If the hostname returns the wrong address, fix the record before changing Coolify or firewall settings. If you use Cloudflare or another DNS proxy, start with a direct DNS record while troubleshooting so the origin path is easier to isolate.</li><li>Add the domain through Coolify’s current dashboard workflow and enable HTTPS. Coolify commonly uses a reverse proxy and Let’s Encrypt for certificates, but the exact screens and prerequisites can change. The domain must resolve to this VPS, and the documented HTTP and HTTPS traffic must reach the reverse proxy for certificate issuance.</li><li>Check the complete path in a browser. Confirm that the intended hostname opens, the certificate matches that hostname without a browser warning, and HTTP behaves according to the configuration you chose. Test the VPS IP separately from the hostname; they exercise different paths.</li></ol>\n<p>Open only the ports required by the current Coolify release and the application you intend to run. Add a port only when a service needs it, and restrict its source where practical. The Hostinger firewall and VPS firewall are separate layers, so both must allow the same required traffic.</p>\n<h2 id=\"troubleshoot-by-layer\">Troubleshoot by layer</h2>\n<p>Work from the outside in. Test one layer, record the result, and change only the layer that failed.</p>\n<ul><li><strong>SSH times out:</strong> Check the VPS power state, public IP, Hostinger firewall, VPS firewall, SSH port, and console access. Keep the working session open while correcting rules. If the hostname changed, retry with the original IP.</li><li><strong>The installer fails:</strong> Read the final error, check the supported operating system and available disk, confirm administrative privileges, and verify outbound network access. The exact message varies by installer release. Do not repeatedly rerun a changing installer without checking its current documentation and the partial Docker state it left behind.</li><li><strong>Docker is unavailable:</strong> Run docker version and inspect docker ps. A missing daemon, permission error, or container restart loop points to Docker or the host rather than DNS.</li><li><strong>The dashboard does not open by IP:</strong> Check Coolify containers, listening sockets, the Hostinger firewall, the VPS firewall, and the documented dashboard access path. A timeout usually points to routing or filtering; a refusal usually means that nothing is listening on the tested port.</li><li><strong>The IP works but the domain fails:</strong> Query DNS and compare the result with the VPS IP. Correct stale records or an incorrect AAAA record before changing Coolify settings.</li><li><strong>The certificate fails:</strong> Confirm that DNS points to this VPS, required web traffic reaches the reverse proxy, and no other service owns the needed port. Check the certificate and reverse-proxy logs in Coolify.</li><li><strong>The server appears offline:</strong> Check the dashboard server details, Docker access, container status, system clock, outbound connectivity, and firewall rules affecting the required agent or API path. Re-registering should come after these checks, not before them.</li></ul>\n<h2 id=\"prove-the-vps-is-ready-for-its-first-deployment\">Prove the VPS is ready for its first deployment</h2>\n<p>Before deploying a real application, record the VPS IP, Hostinger console path, SSH key location, administrative access method, Coolify administrator recovery details, domain records, firewall changes, backup destination, and last known working configuration.</p>\n<p>Confirm this evidence:</p>\n<ul><li>SSH works through the recorded recovery path.</li><li>The supported operating-system image and required resources were checked against the current official documentation.</li><li>Docker responds, and Coolify containers remain running rather than repeatedly restarting.</li><li>Coolify lists the local VPS as connected or available and shows Docker and resource information.</li><li>The dashboard is reachable through the intended IP or hostname path.</li><li>DNS resolves the application hostname to the VPS, and HTTPS presents a valid certificate.</li><li>A test resource starts, receives traffic when configured, and retains data in its persistent volume after a restart.</li><li>Backups cover persistent volumes and databases, not only application source code.</li><li>The backup destination exists, credentials are stored safely, and a restore procedure is written down and tested.</li></ul>\n<p>If you cannot restore the first test volume or database, fix the backup and recovery process before adding workloads.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>The Hostinger VPS is ready for a first Coolify deployment when SSH recovery still works, Docker and Coolify remain healthy, the dashboard shows an available server, the domain reaches the reverse proxy over HTTPS, and test data survives a restart. Keep the verification record with the server documentation so the next firewall, DNS, or application change can be reversed without guesswork.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"can-i-install-coolify-on-any-hostinger-vps-image\">Can I install Coolify on any Hostinger VPS image?</h3>\n<p>No. Use an operating system and server size supported by the current Coolify documentation, then confirm that the Hostinger image is clean and provides the required administrative access. Leave room for Docker builds, applications, databases, logs, and persistent storage; Hostinger plan names and available images can change.</p>\n<h3 id=\"why-does-the-coolify-dashboard-open-by-ip-but-not-by-domain\">Why does the Coolify dashboard open by IP but not by domain?</h3>\n<p>That usually separates the installation from the DNS path. Check that the domain’s <code>A</code> record points to the VPS, remove an incorrect <code>AAAA</code> record, and confirm that both Hostinger and VPS firewalls allow the required web traffic. Test DNS before changing Coolify settings or requesting a TLS certificate.</p>\n<h3 id=\"what-should-i-do-if-coolify-says-no-server-is-available\">What should I do if Coolify says no server is available?</h3>\n<p>Check the server entry in the dashboard, then verify Docker access and running Coolify containers on the VPS. Inspect firewall rules, outbound connectivity, system time, and the required agent or API path next. A visible dashboard proves only that the web interface responds; it does not prove that the registered server, Docker daemon, or deployment path is healthy.</p>"
  },
  {
    "id": "art-32",
    "slug": "install-dokploy-hetzner-ubuntu",
    "title": "Install Dokploy Hetzner Ubuntu: A Verified Setup Runbook",
    "subtitle": "Install Dokploy on a Hetzner Ubuntu VPS with ordered preflight checks, secure access, DNS, verification steps, and recovery advice for common failures.",
    "excerpt": "To install Dokploy on a fresh Hetzner Ubuntu VPS, provision a supported x86 server. Verify SSH and firewall access. Then use the supported Dokploy installation method and test Docker, Dokploy services, DNS, the proxy, and the dashboard. Use Ubuntu 24.04 LTS, 2 GB RAM, 30 GB storage, root or sudo access, SSH keys, and a domain or subdomain. Check Hetzner and Dokploy documentation before provisioning because versions, availability, installer behavior, and server choices can change.",
    "description": "Install Dokploy on a Hetzner Ubuntu VPS with ordered preflight checks, secure access, DNS, verification steps, and recovery advice for common failures.",
    "keyword": "install dokploy hetzner ubuntu",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Cloud & Routing Desk",
      "bio": "Troubleshooting guides for reverse proxies, TLS routing, and self-hosted PaaS deployments."
    },
    "date": "2026-11-25",
    "displayDate": "Nov 25, 2026",
    "readingTime": "9 min read",
    "wordCount": 1990,
    "image": "https://tse1.mm.bing.net/th?q=Ubuntu%20server%20Dokploy%20deployment%20dashboard&w=948&h=548&c=7",
    "imageAlt": "Dokploy self-hosted PaaS dashboard running on Hetzner Ubuntu",
    "tags": [
      "Docker"
    ],
    "toc": [
      {
        "id": "the-shortest-safe-path-to-a-working-dokploy-dashboard",
        "title": "The shortest safe path to a working Dokploy dashboard",
        "level": 2
      },
      {
        "id": "prepare-the-hetzner-server-and-fresh-ubuntu-host",
        "title": "Prepare the Hetzner server and fresh Ubuntu host",
        "level": 2
      },
      {
        "id": "install-dokploy-using-the-supported-method",
        "title": "Install Dokploy using the supported method",
        "level": 2
      },
      {
        "id": "verify-dokploy-connect-dns-and-secure-the-dashboard",
        "title": "Verify Dokploy, connect DNS, and secure the dashboard",
        "level": 2
      },
      {
        "id": "when-installation-or-first-access-fails",
        "title": "When installation or first access fails",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "can-i-install-dokploy-on-an-existing-ubuntu-server",
        "title": "Can I install Dokploy on an existing Ubuntu server?",
        "level": 3
      },
      {
        "id": "why-does-the-server-ip-work-but-my-dokploy-domain-does-not",
        "title": "Why does the server IP work but my Dokploy domain does not?",
        "level": 3
      },
      {
        "id": "what-should-i-do-if-ufw-locks-me-out",
        "title": "What should I do if UFW locks me out?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Can I install Dokploy on an existing Ubuntu server?",
        "answer": "A fresh host is safer because old Docker packages, reverse proxies, firewall rules, and occupied ports can interfere with installation. If the server already runs workloads, back them up, inventory services and ports, and confirm the Dokploy requirements before changing anything. Treat a partial installation as a problem to investigate, not a harmless state."
      },
      {
        "question": "Why does the server IP work but my Dokploy domain does not?",
        "answer": "Separate DNS from the dashboard first. Run dig +short your-hostname or getent ahostsv4 your-hostname from outside the server. Compare the result with the VPS public IP. If they differ, correct the A record or wait for DNS caches to update. If they match, inspect the firewall, published port, proxy, and TLS status."
      },
      {
        "question": "What should I do if UFW locks me out?",
        "answer": "Keep an existing SSH session open while changing UFW. Test a second session before closing the first. If the second connection fails, use the original session to add the correct SSH rule or port. If every session is lost, use Hetzner console or recovery access to repair the firewall. Do not flush rules unless you have confirmed how remote access will be restored."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">To install Dokploy on a fresh Hetzner Ubuntu VPS, provision a supported x86 server. Verify SSH and firewall access. Then use the supported Dokploy installation method and test Docker, Dokploy services, DNS, the proxy, and the dashboard. Use Ubuntu 24.04 LTS, 2 GB RAM, 30 GB storage, root or sudo access, SSH keys, and a domain or subdomain. Check Hetzner and Dokploy documentation before provisioning because versions, availability, installer behavior, and server choices can change.</p>\n<h2 id=\"the-shortest-safe-path-to-a-working-dokploy-dashboard\">The shortest safe path to a working Dokploy dashboard</h2>\n<p>Use this checklist to confirm that Dokploy is ready. A successful installer does not prove that DNS, the proxy, TLS, or the first login works.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Gate</th><th>What must be true</th><th>Evidence</th></tr></thead><tbody><tr><td>Host</td><td>Fresh Hetzner x86 VPS, Ubuntu 24.04 LTS, enough RAM and storage</td><td>Hetzner Console and lsb_release -a</td></tr><tr><td>Access</td><td>SSH key works in a second terminal</td><td>A new SSH session opens</td></tr><tr><td>Firewall</td><td>SSH remains reachable and required web ports are allowed</td><td>Remote connection and port test succeed</td></tr><tr><td>Install</td><td>The supported Dokploy installer finishes without an error</td><td>Installer completion output</td></tr><tr><td>Services</td><td>Docker and Dokploy services are running or healthy</td><td>docker ps and service inspection</td></tr><tr><td>DNS</td><td>Your hostname resolves to the VPS public IP</td><td>dig +short or getent ahostsv4</td></tr><tr><td>Proxy</td><td>The dashboard responds through its HTTP or HTTPS entry point</td><td>Browser or curl response</td></tr><tr><td>Completion</td><td>First login works and recovery details are recorded</td><td>Dashboard opens and credentials are stored safely</td></tr></tbody></table></div>\n<p>A domain may not be needed for every local check. That depends on whether the installed Dokploy release exposes a dashboard by IP and port. A domain remains the practical route to a usable, secured dashboard.</p>\n<p>Port numbers, service names, and proxy behavior can change between releases. Use the installer output and supported Dokploy documentation instead of copying an old port list.</p>\n<h2 id=\"prepare-the-hetzner-server-and-fresh-ubuntu-host\">Prepare the Hetzner server and fresh Ubuntu host</h2>\n<p>Start with a genuinely fresh server. Existing Docker packages, reverse proxies, or old firewall rules can interfere with installation. They can also make diagnosis harder. The retrieved Hetzner guidance lists an x86 server, 2 GB RAM, 30 GB storage, Ubuntu 24.04 LTS, root access, a ready domain, and SSH access with key authentication strongly recommended. It gives CX23 and CPX22 as example instance types. Check current availability and specifications in the Hetzner Console.</p>\n<p>Before connecting, have these details ready:</p>\n<ul><li>The Hetzner server’s public IPv4 address.</li><li>An SSH key added during provisioning, or another confirmed administrator access method.</li><li>A domain or subdomain, such as dokploy.example.com.</li><li>Access to the DNS provider for that domain.</li><li>The server’s root or sudo credentials.</li></ul>\n<p>Do not install another Docker platform, Caddy, Traefik, Nginx, or Apache before Dokploy. Keep the first SSH session open while testing access and changing firewall rules.</p>\n<p>Connect from your computer:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux or macOS shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">ssh root@SERVER_PUBLIC_IP</code></pre></div>\n<p>If you use a sudo-enabled account, connect with that account. Open a root shell only when needed:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux or macOS shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">sudo -i</code></pre></div>\n<p>The Dokploy installation script requires root privileges.</p>\n<p>Check the operating system, architecture, memory, disk space, and listening ports:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Ubuntu shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">lsb_release -a\nuname -m\nfree -h\ndf -h /\nss -tulpn</code></pre></div>\n<p>You should see Ubuntu 24.04 LTS and an x86 architecture such as x86_64. You should also see adequate free memory and disk space. No unexpected service should claim the web ports. The retrieved Hetzner guidance says Arm64 is untested and not recommended for this setup.</p>\n<p>Before enabling UFW, open a second terminal. Test a new SSH login there. If it fails, fix the SSH key, username, or server access first.</p>\n<p>If UFW is already active, inspect it instead of replacing its rules:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Ubuntu shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">ufw status verbose</code></pre></div>\n<p>Do not enable UFW until SSH is allowed and a second terminal connects successfully. Keep the original session open until that test passes.</p>\n<p>If you use the standard SSH port, allow SSH and the web ports before enabling UFW:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Ubuntu shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">ufw allow OpenSSH\nufw allow 80/tcp\nufw allow 443/tcp\nufw status numbered\nufw enable</code></pre></div>\n<p>If SSH uses another port, allow that port instead of OpenSSH. Also inspect any Hetzner Cloud firewall attached to the server. Either firewall layer can block traffic. Reconnect from the second terminal after enabling UFW. If it fails, use the original session to correct the rule.</p>\n<h2 id=\"install-dokploy-using-the-supported-method\">Install Dokploy using the supported method</h2>\n<p>Use the supported Dokploy installation method on a fresh Ubuntu host. The exact script URL and installer behavior are controlled by the release. Open Dokploy’s installation page immediately before running the installer. Stop if it shows a different command.</p>\n<ol><li>Confirm that you are root and that no unrelated service uses a required port.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Ubuntu shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">id\nss -tulpn</code></pre></div>\n<p>The first command should show uid=0(root). If a required port is occupied, identify the owning process before continuing.</p>\n<ol start=\"2\"><li>Run the installer shown on the Dokploy installation page.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Ubuntu shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">curl -sSL https://dokploy.com/install.sh | sh</code></pre></div>\n<p>The installer should report progress and finish with an access or completion message. Output, service names, and version numbers vary by release. Record the output instead of relying on an older example.</p>\n<p>Piping a remote script to sh gives that script root access. If the Dokploy page provides a download-and-review method, use it instead. Stop on a shell error, package error, failed Docker operation, or message that a service could not start.</p>\n<ol start=\"3\"><li>Check Docker and Dokploy services before opening the dashboard.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Ubuntu shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker version\ndocker ps --all\ndocker service ls</code></pre></div>\n<p>Docker should answer successfully. Dokploy-related containers or Swarm services should appear. A container in Exited state or a service with zero running replicas is a stop condition. Inspect logs before retrying the installer.</p>\n<ol start=\"4\"><li>If installation stops, preserve the output. Inspect the affected service instead of repeatedly rerunning the script.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Ubuntu shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker ps --all\ndocker service ls\ndocker service ps SERVICE_NAME\ndocker service logs SERVICE_NAME --tail 100</code></pre></div>\n<p>Replace SERVICE_NAME with a name shown by docker service ls. If the installed release specifies another inspection command, use that command.</p>\n<h2 id=\"verify-dokploy-connect-dns-and-secure-the-dashboard\">Verify Dokploy, connect DNS, and secure the dashboard</h2>\n<p>Verify each layer separately before using the dashboard. Check listening ports, firewall access, DNS resolution, proxy routing, TLS, and Dokploy service health. This order helps you identify the failing layer without changing several settings at once.</p>\n<ol><li>Identify the ports that Dokploy actually published.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Ubuntu shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">ss -tulpn\ndocker ps --format &#x27;table {{.Names}}\\t{{.Status}}\\t{{.Ports}}&#x27;</code></pre></div>\n<p>Do not assume that an older tutorial’s port is still correct. Use the installer output and supported Dokploy documentation to identify the dashboard and proxy ports. If a required port is occupied, identify its owner before stopping anything.</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Ubuntu shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">sudo ss -ltnp\nsudo lsof -iTCP -sTCP:LISTEN -n -P</code></pre></div>\n<ol start=\"2\"><li>Create an A record for the dashboard hostname. For example, dokploy.example.com should point to the VPS public IPv4 address. The retrieved Hetzner material describes either a root-domain A record or a subdomain A record. It gives automatic TTL or the provider’s normal value.</li><li>Test DNS from a machine outside the server.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux or macOS shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">dig +short dokploy.example.com\ngetent ahostsv4 dokploy.example.com</code></pre></div>\n<p>The returned address should match the VPS public IPv4 address. If it does not, correct the DNS record or wait for provider caches to update. Test the server IP separately so DNS problems are not mistaken for Dokploy failures.</p>\n<ol start=\"4\"><li>Open the dashboard at the address and port reported by the installer. If the proxy is configured for the hostname, use the hostname instead of the raw IP. Complete the first-login flow and set a strong administrator password.</li><li>Configure the custom domain and TLS through the Dokploy dashboard workflow for your release. Proxy components and configuration can vary. Follow version-matched Dokploy instructions instead of hard-coding a proxy configuration. Automatic certificate issuance also depends on correct DNS and inbound HTTP or HTTPS access.</li><li>Recheck service health after login.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Ubuntu shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker service ls\ndocker ps --all</code></pre></div>\n<p>Before deploying an application, record the Dokploy version shown in the dashboard, hostname, DNS provider, server IP, firewall rules, storage location, administrator recovery details, and the Docker volume or backup procedure documented for that release. Do not store passwords in shell history or the application repository.</p>\n<h2 id=\"when-installation-or-first-access-fails\">When installation or first access fails</h2>\n<p>Use the symptom to choose the next check. Change one layer at a time. Save logs and service details before attempting a reinstall or rollback.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Symptom</th><th>Check first</th><th>Safe next action</th></tr></thead><tbody><tr><td>Installer exits with an error</td><td>Final installer output, Docker status, disk space, and occupied ports</td><td>Save the error, inspect services and logs, then follow Dokploy recovery steps</td></tr><tr><td>A port is already in use</td><td>ss -tulpn and lsof</td><td>Stop or reconfigure only the identified unrelated service; do not kill an unknown process</td></tr><tr><td>SSH works but the dashboard does not</td><td>Listening ports, UFW, and any Hetzner Cloud firewall</td><td>Allow only the documented Dokploy web ports and test again</td></tr><tr><td>IP works but hostname fails</td><td>dig or getent ahostsv4 from an external machine</td><td>Correct the A record and wait for DNS caches to update</td></tr><tr><td>HTTP reaches the server but proxy routing fails</td><td>Dokploy service state and proxy logs</td><td>Check the hostname configured in Dokploy and inspect proxy service logs</td></tr><tr><td>HTTPS certificate fails</td><td>DNS, port 80 or 443 access, hostname spelling, and certificate status</td><td>Fix DNS and firewall access before retrying certificate issuance</td></tr><tr><td>A service is running but the dashboard is incomplete</td><td>Container status, service replicas, and recent logs</td><td>Treat the installation as partial and resolve the unhealthy component before deploying</td></tr></tbody></table></div>\n<p>For a service-specific investigation, first list the names and states:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Ubuntu shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker service ls\ndocker ps --all</code></pre></div>\n<p>Then inspect the named service:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Ubuntu shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker service ps SERVICE_NAME\ndocker service logs SERVICE_NAME --tail 100</code></pre></div>\n<p>If you need to roll back, do not delete Docker volumes or reinstall blindly. Capture the logs, service list, configuration, and generated credentials first. A reinstall can remove useful failure evidence and may affect deployed data.</p>\n<p>Keep a recovery note with the Hetzner server ID and IP, Ubuntu version, SSH key owner, firewall rules, Dokploy hostname, DNS provider, Dokploy version, proxy and service names, volume locations, administrator recovery method, and last known-good backup. Dokploy stores application data in Docker volumes. Identify how those volumes and database data will be backed up before the first production deployment.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>The installation is ready for a first application only after every access layer passes. SSH must still work, and Docker and Dokploy services must be healthy. Required ports must be reachable, the hostname must resolve to the VPS, the proxy must respond, TLS must be configured as intended, and dashboard login must succeed. Record the configuration and backup procedure before deploying data-bearing workloads.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"can-i-install-dokploy-on-an-existing-ubuntu-server\">Can I install Dokploy on an existing Ubuntu server?</h3>\n<p>A fresh host is safer because old Docker packages, reverse proxies, firewall rules, and occupied ports can interfere with installation. If the server already runs workloads, back them up, inventory services and ports, and confirm the Dokploy requirements before changing anything. Treat a partial installation as a problem to investigate, not a harmless state.</p>\n<h3 id=\"why-does-the-server-ip-work-but-my-dokploy-domain-does-not\">Why does the server IP work but my Dokploy domain does not?</h3>\n<p>Separate DNS from the dashboard first. Run <code>dig +short your-hostname</code> or <code>getent ahostsv4 your-hostname</code> from outside the server. Compare the result with the VPS public IP. If they differ, correct the A record or wait for DNS caches to update. If they match, inspect the firewall, published port, proxy, and TLS status.</p>\n<h3 id=\"what-should-i-do-if-ufw-locks-me-out\">What should I do if UFW locks me out?</h3>\n<p>Keep an existing SSH session open while changing UFW. Test a second session before closing the first. If the second connection fails, use the original session to add the correct SSH rule or port. If every session is lost, use Hetzner console or recovery access to repair the firewall. Do not flush rules unless you have confirmed how remote access will be restored.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://community.hetzner.com/tutorials/setup-dokploy-on-your-vps\" target=\"_blank\" rel=\"noopener noreferrer\">Setup Dokploy on your VPS | Hetzner Community</a> (community.hetzner.com)</li><li><a href=\"https://blog.radwebhosting.com/install-dokploy-on-ubuntu-vps?amp=\" target=\"_blank\" rel=\"noopener noreferrer\">How To Install Dokploy On Ubuntu VPS - Rad Web Hosting Blog</a> (blog.radwebhosting.com)</li><li><a href=\"https://community.hetzner.com/tutorials/setup-dokploy-on-your-vps#step-5---configure-custom-domain-for-dashboard\" target=\"_blank\" rel=\"noopener noreferrer\">Setup Dokploy on your VPS | Hetzner Community</a> (community.hetzner.com)</li><li><a href=\"https://www.mintlify.com/marton-harangi/Hetzner-Zero-Trust-VPS/setup/dokploy-installation\" target=\"_blank\" rel=\"noopener noreferrer\">Dokploy installation - Hetzner Zero Trust VPS</a> (mintlify.com)</li></ul>"
  },
  {
    "id": "art-33",
    "slug": "invoiceshelf-docker-compose",
    "title": "InvoiceShelf Docker Compose: Start to Verified Backups",
    "subtitle": "Self host InvoiceShelf with Docker Compose, then verify persistence, HTTPS, backups, restores, and upgrades against current official image and configuration guidance.",
    "excerpt": "To self-host InvoiceShelf with Docker Compose, first verify the current official image, release tag, supported database, environment variables, ports, and Compose requirements. Then run the app with persistent storage. Keep the database private, put HTTPS in front of the app, and test backups and container recreation before using real invoices. InvoiceShelf documents Docker as a self-hosting route and provides an official image and preconfigured Compose files.",
    "description": "Self host InvoiceShelf with Docker Compose, then verify persistence, HTTPS, backups, restores, and upgrades against current official image and configuration guidance.",
    "keyword": "self host invoiceshelf docker compose",
    "category": "software",
    "categoryLabel": "Software & Applications",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Everyday Self-Hosting Desk",
      "bio": "Clear, non-intimidating guides for households and teams adopting self-hosted software."
    },
    "date": "2026-11-23",
    "displayDate": "Nov 23, 2026",
    "readingTime": "9 min read",
    "wordCount": 2057,
    "image": "https://tse1.mm.bing.net/th?q=InvoiceShelf%20self-hosted%20server%20InvoiceShelf%20Docker%20Compose%3A%20Start%20self%20host%20invoiceshelf%20docker%20compose&w=948&h=548&c=7",
    "imageAlt": "InvoiceShelf self-hosted billing stack deployed with Docker Compose",
    "tags": [
      "Docker"
    ],
    "toc": [
      {
        "id": "check-the-supported-invoiceshelf-deployment-first",
        "title": "Check the supported InvoiceShelf deployment first",
        "level": 2
      },
      {
        "id": "prepare-the-host-and-create-a-copy-adapted-compose-project",
        "title": "Prepare the host and create a copy-adapted Compose project",
        "level": 2
      },
      {
        "id": "start-the-services-and-verify-persistence",
        "title": "Start the services and verify persistence",
        "level": 2
      },
      {
        "id": "put-invoiceshelf-behind-https-and-configure-email",
        "title": "Put InvoiceShelf behind HTTPS and configure email",
        "level": 2
      },
      {
        "id": "back-up-the-database-and-files-then-rehearse-a-restore",
        "title": "Back up the database and files, then rehearse a restore",
        "level": 2
      },
      {
        "id": "upgrade-in-stages-and-troubleshoot-the-failing-layer",
        "title": "Upgrade in stages and troubleshoot the failing layer",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "can-i-run-invoiceshelf-with-sqlite",
        "title": "Can I run InvoiceShelf with SQLite?",
        "level": 3
      },
      {
        "id": "should-i-expose-the-invoiceshelf-database-port",
        "title": "Should I expose the InvoiceShelf database port?",
        "level": 3
      },
      {
        "id": "what-must-an-invoiceshelf-backup-contain",
        "title": "What must an InvoiceShelf backup contain?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Can I run InvoiceShelf with SQLite?",
        "answer": "Yes. The official Docker quick start documents a minimal SQLite setup with persistent InvoiceShelf storage. Confirm that the selected current release still uses that layout. Back up the SQLite data consistently with attachments and other application files."
      },
      {
        "question": "Should I expose the InvoiceShelf database port?",
        "answer": "No. Keep the database on an internal Compose network. Publish only the application through a reverse proxy or local host binding. For administrative access, use a controlled tunnel or temporary firewall rule instead of leaving the database exposed."
      },
      {
        "question": "What must an InvoiceShelf backup contain?",
        "answer": "Back up the database dump and every persistent application directory containing invoices, attachments, generated documents, or configuration. Restore both on an isolated stack. Test login, invoices, attachments, document generation, and email configuration."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">To self-host InvoiceShelf with Docker Compose, first verify the current official image, release tag, supported database, environment variables, ports, and Compose requirements. Then run the app with persistent storage. Keep the database private, put HTTPS in front of the app, and test backups and container recreation before using real invoices. InvoiceShelf documents Docker as a self-hosting route and provides an official image and preconfigured Compose files.</p>\n<h2 id=\"check-the-supported-invoiceshelf-deployment-first\">Check the supported InvoiceShelf deployment first</h2>\n<p>Use the current InvoiceShelf download page and project repository as the authority for the deployment you plan to run. InvoiceShelf lists stable and insider release channels. Use the stable channel for business data unless you deliberately want preview software. The official site also provides an image and preconfigured Docker Compose files.</p>\n<p>The documented minimal path uses SQLite. It publishes the web service on host port 8080, sets APP_URL, selects DB_CONNECTION=sqlite, and persists /var/www/html/storage. A separate database can help with independent dumps or different growth and recovery plans. However, the supplied material does not confirm that every current release supports MariaDB or PostgreSQL with the same variables. Confirm the release before adapting the example.</p>\n<p>Check these values in the official files before writing compose.yml:</p>\n<ul><li>The official image name and an exact stable tag. The official quick start shows invoiceshelf/invoiceshelf, but available tags can change.</li><li>The supported database engines and required database version.</li><li>The exact database variables: driver, host, port, database name, username, and password.</li><li>The application URL variable and any trusted-host or reverse-proxy settings.</li><li>The internal web port and any required queue, PDF, or mail services.</li><li>The Docker Engine and Compose requirements for the selected release.</li></ul>\n<p>If the official files support only SQLite for your release, use that documented layout and persist the exact storage path. Do not infer production database support from a development Compose file or third-party listing.</p>\n<h2 id=\"prepare-the-host-and-create-a-copy-adapted-compose-project\">Prepare the host and create a copy-adapted Compose project</h2>\n<p>Before starting, prepare a Linux host with Docker Engine and the Docker Compose plugin. You also need permission to manage containers, enough disk space for invoices and backups, and a domain name if you plan to publish InvoiceShelf through HTTPS. Keep the project directory private because it contains database credentials.</p>\n<p>Create the directories and a private environment file:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">sudo mkdir -p /opt/invoiceshelf/{app-data,attachments,db-data,backups}\nsudo chown -R &quot;$USER&quot;:&quot;$USER&quot; /opt/invoiceshelf\ncd /opt/invoiceshelf\ntouch .env\nchmod 600 .env</code></pre></div>\n<p>The exact environment-variable names and values depend on the release. Copy them from the current official example. The following shows intended values, not a guaranteed schema:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">/opt/invoiceshelf/.env</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-dotenv\">INVOICESHELF_IMAGE=invoiceshelf/invoiceshelf:REPLACE_WITH_CURRENT_STABLE_TAG\nAPP_URL=https://billing.example.com\nDB_CONNECTION=REPLACE_WITH_SUPPORTED_DRIVER\nDB_HOST=db\nDB_PORT=REPLACE_WITH_SUPPORTED_PORT\nDB_DATABASE=invoiceshelf\nDB_USERNAME=invoiceshelf\nDB_PASSWORD=REPLACE_WITH_LONG_RANDOM_SECRET\nDB_ROOT_PASSWORD=REPLACE_WITH_DIFFERENT_LONG_RANDOM_SECRET</code></pre></div>\n<p>Replace every marked value before starting. If the current official release uses other variable names, copy those names instead of forcing this example to fit.</p>\n<p>Create compose.yml from the official service definition for the release you selected. This skeleton shows the required boundaries. The app and database share a private network. Only the app has a host-facing port. Persistent host directories hold application and database data.</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">compose.yml</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-yaml\">services:\n  app:\n    image: ${INVOICESHELF_IMAGE}\n    restart: unless-stopped\n    env_file:\n      - .env\n    depends_on:\n      db:\n        condition: service_healthy\n    networks:\n      - frontend\n      - backend\n    volumes:\n      - ./app-data:/var/www/html/storage\n      - ./attachments:/var/www/html/storage/app/public\n    ports:\n      - &quot;127.0.0.1:8080:80&quot;\n\n  db:\n    image: REPLACE_WITH_OFFICIAL_DATABASE_IMAGE_AND_PINNED_TAG\n    restart: unless-stopped\n    environment:\n      MYSQL_DATABASE: ${DB_DATABASE}\n      MYSQL_USER: ${DB_USERNAME}\n      MYSQL_PASSWORD: ${DB_PASSWORD}\n      MYSQL_ROOT_PASSWORD: ${DB_ROOT_PASSWORD}\n    volumes:\n      - ./db-data:/var/lib/mysql\n    networks:\n      - backend\n    healthcheck:\n      test: [&quot;CMD&quot;, &quot;healthcheck-command-from-the-official-database-image&quot;]\n      interval: 10s\n      timeout: 5s\n      retries: 12\n\nnetworks:\n  frontend:\n  backend:\n    internal: true</code></pre></div>\n<p>The database image, health-check command, database environment keys, and application mount paths are placeholders. The retrieved material does not verify a current production MariaDB or PostgreSQL schema. Copy these details from the official Compose file for the release you chose. Do not use overlapping mounts until the image documentation confirms them. A wrong mount can hide files already inside the container.</p>\n<p>For the documented SQLite route, remove the database service. Persist the exact official storage path instead of using the database skeleton. Validate the rendered Compose configuration before pulling images:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker compose config</code></pre></div>\n<p>Check that the output contains pinned image tags, non-empty secrets, persistent host paths, and no published database port such as 3306:3306. Do not commit .env or backup files to a public repository.</p>\n<h2 id=\"start-the-services-and-verify-persistence\">Start the services and verify persistence</h2>\n<p>Start the database first when using a separate database service. This reveals database readiness problems before application errors obscure them.</p>\n<ol><li>Pull and start the database service.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">cd /opt/invoiceshelf\ndocker compose pull db\ndocker compose up -d db\ndocker compose ps\ndocker compose logs --tail=100 db</code></pre></div>\n<p>The database should become ready without a restart loop. If it does not, fix the image, credentials, permissions, disk space, or health check before starting the app.</p>\n<ol start=\"2\"><li>Pull and start the application after the database is ready.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker compose pull app\ndocker compose up -d app\ndocker compose ps\ndocker compose logs --tail=200 app</code></pre></div>\n<p>Look for normal startup or completed migrations. Log wording varies by release. Connection errors usually indicate database readiness or mismatched host, port, or credentials. An unknown-variable error usually indicates a Compose file from another release.</p>\n<ol start=\"3\"><li>Test the local application endpoint.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">curl -I http://127.0.0.1:8080</code></pre></div>\n<p>You should receive an HTTP response from InvoiceShelf, even if it redirects to a setup page. If the local endpoint works but the public URL later fails, check the reverse proxy, DNS, firewall, or certificate. Do not restart the app blindly.</p>\n<ol start=\"4\"><li>Open the local address or temporary hostname and complete first-run setup. Create a separate administrator account with a unique password. Store its recovery details in a password manager. Set APP_URL to the final HTTPS address before creating customer-facing links.</li><li>Create a clearly identifiable test customer or invoice and, if applicable, upload an attachment. Refresh the page and record the test record&#x27;s identifier.</li></ol>\n<p>Do not run docker compose down -v during the persistence test. Removing volumes is destructive.</p>\n<ol start=\"6\"><li>Recreate the containers without deleting persistent data.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker compose down\ndocker compose up -d\ndocker compose ps</code></pre></div>\n<p>Sign in again and confirm that the test record and attachment remain. docker compose down removes containers and the Compose network, but it does not remove bind-mounted host directories. The test passes when InvoiceShelf is reachable, login works, and the same data remains after recreation.</p>\n<h2 id=\"put-invoiceshelf-behind-https-and-configure-email\">Put InvoiceShelf behind HTTPS and configure email</h2>\n<p>Use a reverse proxy such as Caddy, Nginx Proxy Manager, or Traefik in front of InvoiceShelf. Point the billing hostname to the proxy. Obtain a certificate through its supported certificate flow. Then forward requests to the app&#x27;s local host binding or a shared proxy network. Keep the database on the internal Compose network and publish no database port.</p>\n<p>Set APP_URL to the HTTPS address. Apply any trusted-proxy, trusted-host, or forwarded-header settings required by the current release. The exact names must come from that release&#x27;s documentation. Test the public HTTPS URL and the direct local endpoint. If the local endpoint works but the public request fails, check DNS, firewall rules, certificate issuance, and the proxy upstream in that order.</p>\n<p>Configure email only after the web application works. Use the release&#x27;s exact SMTP settings for server, port, encryption, username, password, sender address, and sender name. Send a test message to an address you control. Compare the result with the application mail log and the SMTP provider&#x27;s delivery log. If it fails, check DNS resolution and outbound firewall policy from the app&#x27;s network. Then check SMTP authentication and TLS mode.</p>\n<h2 id=\"back-up-the-database-and-files-then-rehearse-a-restore\">Back up the database and files, then rehearse a restore</h2>\n<p>Back up structured database records and every persistent application directory. Include attachments, generated documents, configuration, and other application state. A database-only backup can omit files. A file-only backup can omit records.</p>\n<p>Schedule a consistent database dump and copy the application files in the same maintenance window. For a MariaDB-style deployment, use the database client&#x27;s documented dump command. Write the dump outside the live database directory. The exact command depends on the official database image:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">mkdir -p /opt/invoiceshelf/backups\nsudo docker compose exec -T db sh -c &#x27;database-dump-command-using-the-official-client&#x27; &gt; /opt/invoiceshelf/backups/invoiceshelf.sql\nsudo tar -C /opt/invoiceshelf -czf /opt/invoiceshelf/backups/invoiceshelf-files.tar.gz app-data attachments</code></pre></div>\n<p>Do not use a raw copy of a live database directory as your only backup. Restrict backup-file permissions, encrypt backups, and copy them to storage separate from the server. Keep at least one copy that a compromised host cannot overwrite.</p>\n<p>Restore the dump and files on an isolated host or separate Compose project. Use a test APP_URL. Do not expose the restored stack publicly, and leave production untouched. Verify login, existing invoices, attachments, PDF generation, and email configuration. Record the restore commands and the date of the last successful rehearsal. A backup is operationally useful only after this test succeeds.</p>\n<figure class=\"article-inline-figure\"><img src=\"https://tse1.mm.bing.net/th?q=InvoiceShelf%20backup%20drive%20and%20server&amp;w=624&amp;h=352&amp;c=7\" alt=\"An external drive and server are arranged for backing up InvoiceShelf data.\" width=\"624\" height=\"352\" loading=\"lazy\" referrerpolicy=\"no-referrer\"><figcaption>An external drive and server are arranged for backing up InvoiceShelf data.</figcaption></figure>\n<h2 id=\"upgrade-in-stages-and-troubleshoot-the-failing-layer\">Upgrade in stages and troubleshoot the failing layer</h2>\n<p>Before upgrading, record the current image tags. Save a verified database dump and file backup. Read the selected release&#x27;s migration notes. Confirm the target image and database combination against the current official files. Keep the old image tag available until validation is complete.</p>\n<ol><li>Save the current Compose files and .env in a private location.</li><li>Pull the target images without deleting data.</li><li>Pause public traffic if the release notes require a maintenance window.</li><li>Start the database at its approved version. Then start InvoiceShelf and watch the migration logs.</li><li>Check login, existing invoices, attachments, PDFs, SMTP, and the public HTTPS URL.</li><li>Keep the release only after those checks pass.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker compose config\ndocker compose pull\ndocker compose up -d db\ndocker compose logs --tail=200 db\ndocker compose up -d app\ndocker compose logs --tail=300 app\ndocker compose ps</code></pre></div>\n<p>If migrations fail or data is missing, stop the cutover instead of repeatedly restarting. Roll back only when the release notes support it. Restore the previous image and configuration. If the migration changed the schema, restore the database and files from the pre-upgrade backup. A database downgrade is not automatically safe.</p>\n<p>Troubleshoot from the first failing layer:</p>\n<ul><li><strong>The app exits:</strong> Inspect docker compose logs app, the image tag, required variables, file ownership, mounted paths, and available disk space. A missing or renamed variable often indicates a release mismatch.</li><li><strong>The database connection fails:</strong> Inspect docker compose logs db. Compare the app&#x27;s database host, port, name, username, and password with the database service. Confirm readiness and use the Compose service name rather than localhost.</li><li><strong>Login loops or redirects:</strong> Check APP_URL, HTTPS forwarding headers, cookies, trusted-host settings, and the browser hostname. Do not erase application data as a first response.</li><li><strong>Email fails:</strong> Test the SMTP hostname and port from the app&#x27;s network. Then check encryption, credentials, sender policy, provider logs, and application mail logs.</li><li><strong>Invoices or attachments disappear:</strong> Inspect the host directories and mounts with docker inspect. Check container-user permissions and look for a second mount hiding the expected directory. Restore a test backup before changing paths.</li><li><strong>The proxy returns a gateway error:</strong> Request the local app endpoint and inspect application logs. Then inspect proxy upstream and certificate logs. A valid certificate does not prove that the upstream container is healthy.</li></ul>\n<p>Docker Compose is a poor fit if you cannot patch the host, protect secrets, monitor disk usage, or rehearse restores. The operator remains responsible for the server, firewall, Docker updates, DNS, TLS, SMTP credentials, access control, backups, and applicable business record-retention obligations.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>The deployment is ready when the official image and configuration are verified. The app must survive container recreation with its data intact. The database must have no public port. HTTPS and SMTP must work, and a separate restore rehearsal must succeed. Keep the Compose files, image tags, backups, and restore notes together so the next upgrade is controlled rather than guesswork.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"can-i-run-invoiceshelf-with-sqlite\">Can I run InvoiceShelf with SQLite?</h3>\n<p>Yes. The official Docker quick start documents a minimal SQLite setup with persistent InvoiceShelf storage. Confirm that the selected current release still uses that layout. Back up the SQLite data consistently with attachments and other application files.</p>\n<h3 id=\"should-i-expose-the-invoiceshelf-database-port\">Should I expose the InvoiceShelf database port?</h3>\n<p>No. Keep the database on an internal Compose network. Publish only the application through a reverse proxy or local host binding. For administrative access, use a controlled tunnel or temporary firewall rule instead of leaving the database exposed.</p>\n<h3 id=\"what-must-an-invoiceshelf-backup-contain\">What must an InvoiceShelf backup contain?</h3>\n<p>Back up the database dump and every persistent application directory containing invoices, attachments, generated documents, or configuration. Restore both on an isolated stack. Test login, invoices, attachments, document generation, and email configuration.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://invoiceshelf.com/download\" target=\"_blank\" rel=\"noopener noreferrer\">InvoiceShelf</a> (invoiceshelf.com)</li></ul>"
  },
  {
    "id": "art-34",
    "slug": "migrate-vercel-to-coolify-nextjs",
    "title": "Migrate Vercel to Coolify for Next.js: controlled cutover",
    "subtitle": "Plan a controlled Vercel to Coolify migration for Next.js, with deployment settings, secrets, DNS cutover, feature gaps, verification, and rollback steps.",
    "excerpt": "Yes—you can move a Next.js app from Vercel to Coolify. Coolify isn’t a drop-in replacement. Your application code may stay mostly portable, but you’ll manage deployment, caching, storage, cron, previews, monitoring, and integrations. The safest path is to classify dependencies, build staging, test production workflows, and switch DNS with rollback ready.",
    "description": "Plan a controlled Vercel to Coolify migration for Next.js, with deployment settings, secrets, DNS cutover, feature gaps, verification, and rollback steps.",
    "keyword": "migrate vercel to coolify nextjs",
    "category": "web-development",
    "categoryLabel": "Web Development",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Cloud & Routing Desk",
      "bio": "Troubleshooting guides for reverse proxies, TLS routing, and self-hosted PaaS deployments."
    },
    "date": "2026-11-21",
    "displayDate": "Nov 21, 2026",
    "readingTime": "10 min read",
    "wordCount": 2123,
    "image": "https://tse1.mm.bing.net/th?q=Developer%20viewing%20Coolify%20Next.js%20deployment&w=948&h=548&c=7",
    "imageAlt": "Developer reviewing Next.js deployment cutover from Vercel to Coolify",
    "tags": [
      "Coolify"
    ],
    "toc": [
      {
        "id": "1-decide-what-moves-before-you-migrate",
        "title": "1. Decide what moves before you migrate",
        "level": 2
      },
      {
        "id": "2-build-and-deploy-a-staging-application-in-coolify",
        "title": "2. Build and deploy a staging application in Coolify",
        "level": 2
      },
      {
        "id": "3-test-runtime-behavior-and-external-services",
        "title": "3. Test runtime behavior and external services",
        "level": 2
      },
      {
        "id": "4-prepare-domains-dns-https-and-previews",
        "title": "4. Prepare domains, DNS, HTTPS, and previews",
        "level": 2
      },
      {
        "id": "5-transfer-production-data-and-cut-over-traffic",
        "title": "5. Transfer production data and cut over traffic",
        "level": 2
      },
      {
        "id": "6-roll-back-deliberately-and-operate-coolify-afterward",
        "title": "6. Roll back deliberately and operate Coolify afterward",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "can-every-next-js-app-on-vercel-move-to-coolify-unchanged",
        "title": "Can every Next.js app on Vercel move to Coolify unchanged?",
        "level": 3
      },
      {
        "id": "should-i-use-standalone-output-for-a-next-js-deployment-on-coolify",
        "title": "Should I use standalone output for a Next.js deployment on Coolify?",
        "level": 3
      },
      {
        "id": "what-is-the-safest-way-to-roll-back-after-changing-dns",
        "title": "What is the safest way to roll back after changing DNS?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Can every Next.js app on Vercel move to Coolify unchanged?",
        "answer": "No. The Next.js code may be portable, but Vercel-managed databases, storage, cron, queues, analytics, previews, and edge behavior need replacements or configuration changes. Apps with simple server rendering and external data services usually need less redesign than apps built around Vercel-only integrations."
      },
      {
        "question": "Should I use standalone output for a Next.js deployment on Coolify?",
        "answer": "Use standalone output when you want an explicit Docker runtime with only the files needed to run the server. It isn’t required for every deployment. If you choose it, copy the generated server, static files, and public files correctly, start the generated server, and test native dependencies. Check current Next.js documentation first."
      },
      {
        "question": "What is the safest way to roll back after changing DNS?",
        "answer": "Keep the working Vercel deployment, restore the previous DNS records, and account for DNS caching and database writes before reopening traffic. DNS rollback doesn’t undo migrations, orders, uploads, or account changes made on Coolify. Take a final backup and define how those writes will be reconciled before cutover."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">Yes—you can move a Next.js app from Vercel to Coolify. Coolify isn’t a drop-in replacement. Your application code may stay mostly portable, but you’ll manage deployment, caching, storage, cron, previews, monitoring, and integrations. The safest path is to classify dependencies, build staging, test production workflows, and switch DNS with rollback ready.</p>\n<h2 id=\"1-decide-what-moves-before-you-migrate\">1. Decide what moves before you migrate</h2>\n<p>Coolify can fit when you want control over the server, Docker deployment, networking, and hosting costs. It may fit less well if your app relies on Vercel-only services or your team doesn’t want to operate databases, storage, workers, monitoring, and updates. Vercel hides more infrastructure; Coolify gives you more control and responsibility.</p>\n<p>Classify each dependency before creating the target application:</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Vercel or Next.js feature</th><th>Coolify result</th><th>What to do</th></tr></thead><tbody><tr><td>Server-rendered pages</td><td>Usually portable</td><td>Match Node.js and the start command</td></tr><tr><td>API routes and middleware</td><td>Usually portable</td><td>Test headers, cookies, rewrites, and timeouts</td></tr><tr><td>Server Actions</td><td>Usually portable</td><td>Test request size, authentication, and persistence</td></tr><tr><td>Next.js image optimization</td><td>Usually available</td><td>Test remote hosts and cache behavior</td></tr><tr><td>ISR and revalidation</td><td>Configuration-sensitive</td><td>Decide how cache persistence will work</td></tr><tr><td>Vercel Postgres or other managed data</td><td>Not transferred automatically</td><td>Dump, restore, and verify the database</td></tr><tr><td>Vercel Blob, KV, or managed queues</td><td>Needs a replacement</td><td>Choose another supported service</td></tr><tr><td>Vercel Cron</td><td>Needs a scheduler</td><td>Recreate the jobs in Coolify or externally</td></tr><tr><td>Vercel previews</td><td>Needs configuration</td><td>Create preview deployments or another review flow</td></tr><tr><td>Vercel Analytics and integrations</td><td>May need replacement</td><td>Reinstall an equivalent tool or remove the dependency</td></tr></tbody></table></div>\n<p>Before deployment, list the repository, package manager, lockfile, Node.js version, and all build-time and runtime variables. Also list the database, object storage, uploads, webhooks, email provider, queues, scheduled jobs, OAuth callbacks, DNS records, and third-party allowlists. Vercel variables and integrations may not appear fully in Git. Export or document them before the first target build. Keep separate development, preview, and production records.</p>\n<p>Never commit exported secrets. Don’t place them in a repository or Docker image. Build-time variables must exist during compilation. Server-only values should enter when the container runs. Browser-visible variables must follow the framework’s public-variable convention and contain no credentials.</p>\n<p>Don’t start production migration until you have a verified database backup, separate staging configuration, and documented rollback path.</p>\n<h2 id=\"2-build-and-deploy-a-staging-application-in-coolify\">2. Build and deploy a staging application in Coolify</h2>\n<p>Build staging before production. Use the same repository and production commit, but a separate Coolify application, hostname, and database or schema where possible. This lets you verify the build, runtime, environment variables, health checks, and external services without production traffic or credentials.</p>\n<ol><li>Connect the staging application to the repository.</li></ol>\n<p>Coolify should read the repository and deploy the selected commit without production traffic or credentials.</p>\n<ol start=\"2\"><li>Match the application’s Node.js version.</li></ol>\n<p>Read the version from package.json, .nvmrc, volta configuration, or the current Vercel project settings. Pin a supported LTS version so local and production environments don’t drift. Check current Coolify and Next.js documentation for supported versions as of 2026.</p>\n<ol start=\"3\"><li>Configure the package manager and build command.</li></ol>\n<p>Use the package manager shown by the lockfile. Typical installation commands are npm ci, pnpm install --frozen-lockfile, or yarn install --frozen-lockfile. Then run the existing build script, usually npm run build or its package-manager equivalent. Don’t change the build command only because the hosting provider changed.</p>\n<ol start=\"4\"><li>Choose the deployment output mode.</li></ol>\n<p>For a normal Node server, use the existing start script, such as npm run start. Make sure it listens on the container interface. For Next.js standalone output, set output: &#x27;standalone&#x27; in next.config.js. Copy the generated standalone files, public, and .next/static into the runtime image. Start the generated server.js. Standalone output can make the runtime image smaller, but it may expose missing files or native dependencies that Vercel previously supplied.</p>\n<ol start=\"5\"><li>Configure the application port and host.</li></ol>\n<p>Expose the container port, commonly 3000, and set Coolify’s application port to the same value. The process must listen on 0.0.0.0, not only localhost. A successful build doesn’t prove that the container can receive requests.</p>\n<ol start=\"6\"><li>Add staging environment variables.</li></ol>\n<p>Enter them through Coolify’s environment or secret settings. Provide build-time variables during the build when required. Keep server-only values private. Use staging credentials for the database, email, OAuth, webhooks, and storage. Never paste production secrets into build logs or commit exported Vercel files.</p>\n<ol start=\"7\"><li>Add a health endpoint and deploy staging.</li></ol>\n<p>Use a small endpoint such as /api/health. It should confirm that the process answers requests without destructive work. If a Docker health check uses curl, include curl in the image. Coolify’s UI health check can override the Dockerfile check, so verify which one is active.</p>\n<p>The staging gate is simple: the container starts, the health endpoint responds, static assets load, and logs show no missing environment variables.</p>\n<h2 id=\"3-test-runtime-behavior-and-external-services\">3. Test runtime behavior and external services</h2>\n<p>A staging home page isn’t enough. Test the routes and integrations that Vercel previously managed. Confirm rendering, authentication, data writes, uploads, caching, webhooks, email, queues, scheduled work, and failure paths before you consider the deployment ready.</p>\n<ol><li>Test rendering and routing.</li></ol>\n<p>Open static, server-rendered, dynamic, and error pages. Check middleware, rewrites, redirects, cookies, authentication, request headers, and host-based routing. Test both the apex and www hosts when both are configured.</p>\n<ol start=\"2\"><li>Test API routes and Server Actions.</li></ol>\n<p>Submit forms, upload representative files, validate authentication, and exercise error paths. Compare request-size and execution-time limits with the server and reverse-proxy settings. Confirm that actions reach the intended database and don’t rely on a Vercel-only variable.</p>\n<ol start=\"3\"><li>Test image optimization and cache headers.</li></ol>\n<p>Load local and remote images through the Next.js image component. Confirm that each remote hostname is allowed and transformed images return the expected content type. Inspect cache headers instead of assuming Vercel’s behavior continues.</p>\n<ol start=\"4\"><li>Test ISR and revalidation.</li></ol>\n<p>Generate a page, change its source data, trigger revalidation, and confirm updated content appears. A self-hosted container may keep ISR data in .next/cache. If deployment replaces that filesystem, the cache can start empty and rebuild on the first request. Decide whether this is acceptable, whether persistent storage is appropriate, or whether you need a shared cache. With multiple instances, one instance’s cache isn’t automatically shared.</p>\n<ol start=\"5\"><li>Test persistence and background work.</li></ol>\n<p>Write an upload to staging storage, redeploy, and read it back. Don’t use the container filesystem for user uploads. Confirm database connections, migrations, transactions, webhooks, email delivery, queue consumers, and scheduled jobs. Recreate Vercel Cron jobs in Coolify or with an external scheduler. Make scheduled work idempotent where the application requires it.</p>\n<ol start=\"6\"><li>Record failures and stop at the gate.</li></ol>\n<p>For each failure, record whether the fix involves application code, a replacement service, a proxy setting, or an accepted behavior difference. Don’t proceed while authentication, payments, uploads, webhooks, or data writes remain unverified. A green build isn’t a green runtime.</p>\n<h2 id=\"4-prepare-domains-dns-https-and-previews\">4. Prepare domains, DNS, HTTPS, and previews</h2>\n<p>Prepare domains and previews before production. Record the current DNS and Vercel settings, then verify the Coolify hostname, certificate, redirects, and application behavior. Keep Vercel attached until those checks pass, so the old deployment remains available during the change.</p>\n<p>Before the production switch, record A, AAAA, CNAME, TXT, MX, verification, redirect, and domain records. Also record every OAuth callback and webhook endpoint. Lower the relevant DNS TTL ahead of the change when the DNS provider permits it. Resolvers can still retain answers beyond the requested TTL.</p>\n<p>Add the production hostname to Coolify. Set the application port and use Coolify’s supported certificate flow, commonly Let’s Encrypt. Check current Coolify and DNS-provider documentation for certificate prerequisites and proxy behavior. Keep the Vercel domain attached until verification passes.</p>\n<p>Preview deployments don’t transfer automatically. Decide whether Coolify will deploy preview branches or whether pull requests will use another review environment. Preview credentials must not reach production databases, storage, queues, or email.</p>\n<p>Before cutover, verify the Coolify hostname over HTTPS, the certificate, HTTP-to-HTTPS redirect, canonical host, redirects, robots behavior, sitemap, static assets, and image transformations. The application should answer on the intended host without relying on Vercel.</p>\n<h2 id=\"5-transfer-production-data-and-cut-over-traffic\">5. Transfer production data and cut over traffic</h2>\n<p>Cut over only after staging passes and production data has a tested backup. Move application data and object storage separately, prepare the production hostname, change DNS, and watch the verification window. Keep Vercel available until critical paths and callbacks work through Coolify.</p>\n<ol><li>Prepare the production configuration.</li></ol>\n<p>Copy reviewed production variables into Coolify’s secret settings. Restore the database from a verified dump or connect to the existing managed database. For PostgreSQL, preserve roles, extensions, ownership, and connection permissions. Move object storage separately. Verify object keys, public URLs, and access policies.</p>\n<ol start=\"2\"><li>Plan the write transition.</li></ol>\n<p>Database migrations and new writes complicate rollback. Take a final backup and apply compatible schema changes. Choose a write-free or dual-write window when the data model requires it. Failing a deployment is safer than starting new code against an old schema. Redeploying the old Vercel build won’t reverse data written by Coolify.</p>\n<ol start=\"3\"><li>Configure the production hostname in Coolify.</li></ol>\n<p>Confirm the application port, HTTPS certificate, environment variables, health check, database connection, storage credentials, and external callbacks before changing DNS.</p>\n<ol start=\"4\"><li>Change the DNS record.</li></ol>\n<p>Update the required record while keeping the Vercel deployment available. Check the domain from more than one network and allow for DNS caching.</p>\n<ol start=\"5\"><li>Verify critical production paths.</li></ol>\n<p>Check the certificate, HTTP-to-HTTPS redirect, canonical host, login, forms, redirects, static assets, image transformations, webhooks, email, and one critical transaction. Confirm that new requests reach Coolify and important callbacks no longer point to Vercel.</p>\n<ol start=\"6\"><li>Watch the verification window.</li></ol>\n<p>Inspect Coolify and application logs, reverse-proxy errors, CPU and memory use, disk space, database connections, queue depth, and scheduled-job history. Keep Vercel serving or ready to serve until this gate passes. Don’t delete the old project during the first verification period.</p>\n<h2 id=\"6-roll-back-deliberately-and-operate-coolify-afterward\">6. Roll back deliberately and operate Coolify afterward</h2>\n<p>A rollback restores traffic while preserving data. It isn’t just an older image deployment. Before cutover, record the old DNS records, Vercel production deployment and branch, environment-variable source, database endpoint, migration state, and every external callback.</p>\n<p>If the new application has accepted writes, stop new writes or use controlled maintenance before switching back. DNS rollback doesn’t undo orders, accounts, uploads, migrations, or other data changes.</p>\n<p>If Coolify fails, restore the previous DNS record to Vercel. Keep the known-good Vercel deployment available. Verify the old domain and authentication flow. Check DNS propagation instead of expecting an instant change. Reconcile Coolify writes before reopening the old application.</p>\n<p>After cutover, maintain:</p>\n<ul><li>Automated database backups, with a restore test and retention policy.</li><li>Persistent or external storage for uploads and caches that must survive redeploys.</li><li>Application and proxy logs with retention that doesn’t expose secrets.</li><li>A health check that tests useful availability without changing data.</li><li>Error monitoring, resource alerts, disk-space alerts, and database connection monitoring.</li><li>Restricted SSH and Coolify access, strong authentication, least-privilege credentials, and documented recovery access.</li><li>A patch process for Coolify, Docker, the host operating system, Node.js, and dependencies.</li><li>Separate staging and production credentials, with previews blocked from production data.</li><li>A scheduled-job record with its owner, frequency, idempotency, and last successful run.</li></ul>\n<p>Review Vercel-specific limits after migration. Analytics, managed databases, blob storage, queues, cron, preview behavior, edge execution, and platform integrations may need separate services or redesign. The migration is complete when production traffic reaches Coolify, critical workflows pass, scheduled work runs, monitoring is active, and the rollback procedure has been checked.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Treat the move as an infrastructure change, not just a new deployment target. Inventory what Vercel supplied, reproduce the build in staging, test persistence and background work, and change DNS only after rollback is real. Check current Coolify, Next.js, Node.js, DNS, and certificate documentation before applying version-specific settings in 2026.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"can-every-next-js-app-on-vercel-move-to-coolify-unchanged\">Can every Next.js app on Vercel move to Coolify unchanged?</h3>\n<p>No. The Next.js code may be portable, but Vercel-managed databases, storage, cron, queues, analytics, previews, and edge behavior need replacements or configuration changes. Apps with simple server rendering and external data services usually need less redesign than apps built around Vercel-only integrations.</p>\n<h3 id=\"should-i-use-standalone-output-for-a-next-js-deployment-on-coolify\">Should I use standalone output for a Next.js deployment on Coolify?</h3>\n<p>Use standalone output when you want an explicit Docker runtime with only the files needed to run the server. It isn’t required for every deployment. If you choose it, copy the generated server, static files, and public files correctly, start the generated server, and test native dependencies. Check current Next.js documentation first.</p>\n<h3 id=\"what-is-the-safest-way-to-roll-back-after-changing-dns\">What is the safest way to roll back after changing DNS?</h3>\n<p>Keep the working Vercel deployment, restore the previous DNS records, and account for DNS caching and database writes before reopening traffic. DNS rollback doesn’t undo migrations, orders, uploads, or account changes made on Coolify. Take a final backup and define how those writes will be reconciled before cutover.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://fabwaseem.com/blog/coolify-vs-vercel\" target=\"_blank\" rel=\"noopener noreferrer\">Coolify vs Vercel for Next.js: Cost, Features, Trade-offs</a> (fabwaseem.com)</li><li><a href=\"https://wz-it.com/en/knowledge/paas-migration/migrate-vercel-to-coolify-hetzner\" target=\"_blank\" rel=\"noopener noreferrer\">Migrate Vercel to Coolify or Hetzner: Next.js Guide</a> (wz-it.com)</li><li><a href=\"https://www.prosamik.com/blogs/move-nextjs-from-vercel-to-coolify\" target=\"_blank\" rel=\"noopener noreferrer\">How to Move a Next.js App from Vercel to Coolify</a> (prosamik.com)</li><li><a href=\"https://wolf-tech.io/blog/deploying-nextjs-to-coolify-the-production-setup-guide\" target=\"_blank\" rel=\"noopener noreferrer\">Deploying Next.js to Coolify: The Production Setup Guide</a> (wolf-tech.io)</li></ul>"
  },
  {
    "id": "art-35",
    "slug": "n8n-dataforseo-nocodb-keyword-workflow",
    "title": "n8n DataForSEO NocoDB Workflow for Rerun-Safe Keywords",
    "subtitle": "Build an n8n DataForSEO NocoDB keyword research workflow with task polling, normalized metrics, deduplicated upserts, and safer reruns in 2026.",
    "excerpt": "Use n8n to read keyword seeds from NocoDB. Submit each seed to the right DataForSEO keyword endpoint. Poll the asynchronous task, normalize its metrics, and upsert deduplicated records into NocoDB. Save each task before polling. Validate task-level responses, limit retries and spend, and use a natural key with the full search context. Endpoint names, payloads, fields, limits, authentication, pricing, and n8n behavior can change. Check the current official DataForSEO and n8n documentation before a 2026 production run.",
    "description": "Build an n8n DataForSEO NocoDB keyword research workflow with task polling, normalized metrics, deduplicated upserts, and safer reruns in 2026.",
    "keyword": "n8n dataforseo nocodb keyword research workflow",
    "category": "web-development",
    "categoryLabel": "Web Development",
    "author": {
      "name": "Think Tech Editorial",
      "role": "Business Workflow Desk",
      "bio": "No-code operations, lead intake pipelines, and practical automation guardrails for small teams."
    },
    "date": "2026-11-19",
    "displayDate": "Nov 19, 2026",
    "readingTime": "9 min read",
    "wordCount": 1933,
    "image": "https://tse1.mm.bing.net/th?q=NocoDB%20spreadsheet%20workflow%20automation%20laptop&w=948&h=548&c=7",
    "imageAlt": "NocoDB database and n8n DataForSEO workflow automation on laptop",
    "tags": [
      "n8n"
    ],
    "toc": [
      {
        "id": "prerequisites-and-schema",
        "title": "Prerequisites and schema",
        "level": 2
      },
      {
        "id": "build-the-seed-intake-and-task-creation-steps",
        "title": "Build the seed intake and task-creation steps",
        "level": 2
      },
      {
        "id": "poll-validate-and-normalize-the-result",
        "title": "Poll, validate, and normalize the result",
        "level": 2
      },
      {
        "id": "upsert-batch-and-control-spend",
        "title": "Upsert, batch, and control spend",
        "level": 2
      },
      {
        "id": "test-and-monitor-the-completed-workflow",
        "title": "Test and monitor the completed workflow",
        "level": 2
      },
      {
        "id": "conclusion",
        "title": "Conclusion",
        "level": 2
      },
      {
        "id": "frequently-asked-questions",
        "title": "Frequently Asked Questions",
        "level": 2
      },
      {
        "id": "should-task-creation-and-result-retrieval-be-separate-n8n-steps",
        "title": "Should task creation and result retrieval be separate n8n steps?",
        "level": 3
      },
      {
        "id": "what-should-happen-when-dataforseo-returns-no-volume-or-cpc",
        "title": "What should happen when DataForSEO returns no volume or CPC?",
        "level": 3
      },
      {
        "id": "can-the-keyword-alone-be-the-nocodb-unique-key",
        "title": "Can the keyword alone be the NocoDB unique key?",
        "level": 3
      },
      {
        "id": "sources",
        "title": "Sources",
        "level": 2
      }
    ],
    "faqs": [
      {
        "question": "Should task creation and result retrieval be separate n8n steps?",
        "answer": "Yes. Save the task ID first, wait, and then poll the documented result endpoint within a bounded retry path. Separate checkpoints make delayed results visible. They also prevent a second task after an uncertain network timeout. Keep the original task available for inspection before retrying paid work."
      },
      {
        "question": "What should happen when DataForSEO returns no volume or CPC?",
        "answer": "Store the metric as null, not zero, unless the provider explicitly returns zero. Zero and unavailable mean different things. Keep the raw response during development because availability can depend on the selected endpoint, location, language, or data source."
      },
      {
        "question": "Can the keyword alone be the NocoDB unique key?",
        "answer": "No. Use a key containing the source, location, language, search engine, device, and normalized keyword. The same phrase can produce different results in different contexts. The composite natural_key keeps reruns idempotent."
      }
    ],
    "contentHtml": "<p class=\"article-lead\">Use n8n to read keyword seeds from NocoDB. Submit each seed to the right DataForSEO keyword endpoint. Poll the asynchronous task, normalize its metrics, and upsert deduplicated records into NocoDB. Save each task before polling. Validate task-level responses, limit retries and spend, and use a natural key with the full search context. Endpoint names, payloads, fields, limits, authentication, pricing, and n8n behavior can change. Check the current official DataForSEO and n8n documentation before a 2026 production run.</p>\n<h2 id=\"prerequisites-and-schema\">Prerequisites and schema</h2>\n<p>Before you build the workflow, prepare an n8n instance, a DataForSEO account with API access, and a NocoDB project. Its API token must read and write the required tables. Cloud and self-hosted n8n can differ in credential storage, networking, and execution settings. Check your installation&#x27;s behavior.</p>\n<p>Store DataForSEO and NocoDB credentials in n8n Credentials. Do not put them in Set nodes, seed records, URLs, or Code nodes. Use separate credentials for development and production. If you self-host n8n with Docker, protect the instance and its encryption configuration. Do not commit API secrets in shared workflow JSON.</p>\n<p>Create these tables before connecting production data:</p>\n<ul><li>Seeds: id, seed, normalized_seed, location_code, language_code, search_engine, device, status, and run_id.</li><li>Runs: started_at, finished_at, requested seed count, task count, result count, status, and error summary.</li><li>Tasks: DataForSEO task_id, the selected task type, seed relation, request payload, submitted time, last poll time, poll count, task status, and raw error text.</li><li>Keywords: keyword, normalized_keyword, natural_key, location, language, search engine, device, source, source task, metrics, intent, SERP data, timestamps, and run relation.</li></ul>\n<p>Add relations from Keywords to Seeds, Tasks, and Runs where they matter. Use this natural key for idempotent writes: source|location_code|language_code|search_engine|device|normalized_keyword. If NocoDB cannot enforce a composite unique index, store this value in one natural_key column and look it up before updating.</p>\n<p>Keep keyword metrics separate. Store search_volume, the endpoint&#x27;s supplied competition or difficulty field, competition_index when returned separately, and cpc in separate columns. Do not treat every field named competition as keyword difficulty. DataForSEO products can expose different metrics by endpoint and data source. Map only fields present in the selected response, and retain raw response data during development.</p>\n<h2 id=\"build-the-seed-intake-and-task-creation-steps\">Build the seed intake and task-creation steps</h2>\n<p>The complete path is seed intake, validation, task creation, task checkpoint, delayed polling, response validation, normalization, NocoDB upsert, and run monitoring. Build and test one seed through that path before adding batching.</p>\n<ol><li>Read one pending record from Seeds. Copy its context into stable n8n fields. Require seed, location_code, language_code, and the selected search-engine setting. Stop before the API call when a required value is missing.</li><li>Configure an n8n HTTP Request node for the selected DataForSEO keyword endpoint. Configure authentication according to the current DataForSEO instructions. Check the task type, asynchronous support, location and language format, accepted search engines and devices, and body structure. The body may require one task object or an array of objects.</li></ol>\n<p>Use this only as an illustrative field mapping. It is not a guaranteed 2026 schema:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Illustrative task payload</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-json\">{\n  &quot;keyword&quot;: &quot;{{$json.seed}}&quot;,\n  &quot;location_code&quot;: &quot;{{$json.location_code}}&quot;,\n  &quot;language_code&quot;: &quot;{{$json.language_code}}&quot;,\n  &quot;device&quot;: &quot;{{$json.device}}&quot;,\n  &quot;search_engine&quot;: &quot;{{$json.search_engine}}&quot;\n}</code></pre></div>\n<p>Check the current official API reference before copying this body. The selected DataForSEO product documentation determines the endpoint, field names, authentication format, location and language identifiers, and synchronous or asynchronous behavior.</p>\n<ol start=\"3\"><li>Inspect the creation response in an IF or Code node. Confirm transport success, the expected task collection, and an identifier for every accepted task. An HTTP success can still contain task-level errors. Save the response and mark the task failed when an identifier is absent.</li><li>Insert the task identifier, seed relation, secret-free payload, selected task type, and submission time into Tasks. This checkpoint helps you diagnose or resume work after a later n8n execution fails.</li></ol>\n<p>The n8n template material describes a workflow that combines NocoDB input and storage with DataForSEO analytics and AI-generated keyword research. Use it as an architectural reference, not as proof that its endpoint or field settings match your request.</p>\n<h2 id=\"poll-validate-and-normalize-the-result\">Poll, validate, and normalize the result</h2>\n<p>Use a bounded polling path. Read the stored task identifier, wait, call the documented result endpoint, and stop after a maximum attempt count or elapsed-time limit. Validate status and task errors before normalizing any result.</p>\n<ol><li>Read the stored task identifier from Tasks. Wait for your chosen interval, then call the documented DataForSEO result endpoint. Poll only within a maximum attempt count or elapsed-time limit. When the limit is reached, mark the task timed out.</li><li>Treat uncertain network failures carefully. Do not create a replacement task while the original task&#x27;s existence is unknown. Check the original task first, or the same seed might create duplicate paid work. Retry transient request failures with increasing delays and a hard limit. Do not retry authentication errors, invalid payloads, unsupported locations, or task-level validation errors.</li><li>Inspect the result body before using Split Out. Check task status, task-level error fields, and the result collection. Send pending work back through the bounded wait path. Mark documented task errors as failed in Tasks. Keep an empty completed result distinct from a missing or malformed response.</li><li>In a Code node, create one predictable item for each returned keyword. Trim the keyword and create normalized_keyword. Build natural_key from source, location, language, search engine, device, and normalized keyword. Use null-safe access so a missing metric becomes null instead of breaking an n8n expression.</li></ol>\n<p>Map fields according to the selected endpoint&#x27;s response:</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Returned data</th><th>NocoDB destination</th></tr></thead><tbody><tr><td>Keyword text</td><td>keyword, normalized_keyword</td></tr><tr><td>Search volume</td><td>search_volume</td></tr><tr><td>Competition or difficulty metric</td><td>The matching named column</td></tr><tr><td>Competition index, when separate</td><td>competition_index</td></tr><tr><td>Cost per click</td><td>cpc</td></tr><tr><td>Intent, when returned</td><td>intent</td></tr><tr><td>Nested SERP feature data</td><td>serp_features or a related table</td></tr><tr><td>Nested SERP result</td><td>Related SERP row with rank, URL, title, domain, and feature type</td></tr></tbody></table></div>\n<p>Preserve the provider&#x27;s original metric names in raw JSON while checking the mapping. Store unavailable metrics as null, not zero, unless the provider explicitly returns zero. If you need SERP data for querying, use a related SERP Results table. Do not flatten an unpredictable nested structure into one keyword row.</p>\n<p>The workflow description sourced for this article also describes storing DataForSEO analytics in NocoDB. Check its fields and endpoint settings against the current response for your chosen DataForSEO product.</p>\n<h2 id=\"upsert-batch-and-control-spend\">Upsert, batch, and control spend</h2>\n<p>Upsert each normalized item by natural_key. Process small batches, limit concurrent requests, and cap seeds, tasks, polls, result rows, and estimated spend. Keep partial work visible so failures remain diagnosable.</p>\n<ol><li>Search Keywords by natural_key before writing each normalized item. Update an existing row; otherwise create one. Keep last_seen_at separate from last_updated_at. A rerun can then show that a keyword appeared without treating every observation as a duplicate.</li><li>Advance pagination only after normalizing and storing the corresponding page. Apply this rule to NocoDB and DataForSEO pages or cursors: persist the current page or cursor, write the rows, and advance it after a successful write. Confirm the exact pagination method in the current API documentation.</li><li>Process a small seed batch through n8n&#x27;s Loop Over Items or Split in Batches. Limit concurrent HTTP requests instead of sending every seed at once. Cap the number of seeds, created tasks, polling attempts, result rows, and estimated spend for each run. Check current DataForSEO quotas, rate limits, billing behavior, and pricing in the official account and API documentation before choosing the caps.</li><li>Keep partial work visible. A failed NocoDB write must not mark the task or run complete. Record submitted, completed, failed, timed-out, normalized, inserted, and updated counts. Store the last poll time, attempt count, task status, and error text. An operator can then diagnose a delayed task without recreating it.</li></ol>\n<p>A practical failure matrix is:</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Symptom</th><th>Checkpoint</th><th>Next action</th></tr></thead><tbody><tr><td>No task ID</td><td>Creation response</td><td>Save the body, mark the task failed, and inspect the payload</td></tr><tr><td>Task remains pending</td><td>Polling</td><td>Continue within the bound, then mark it timed out</td></tr><tr><td>Empty result</td><td>Task body</td><td>Check status, endpoint, seed, and result availability</td></tr><tr><td>Duplicate rows</td><td>Storage</td><td>Compare natural_key construction and lookup behavior</td></tr><tr><td>Missing CPC</td><td>Mapping</td><td>Store null and verify field availability for the endpoint</td></tr><tr><td>Rate-limit response</td><td>HTTP request</td><td>Delay, reduce concurrency, and check current limits</td></tr><tr><td>NocoDB rejection</td><td>Storage validation</td><td>Check types, null handling, relation IDs, and column names</td></tr></tbody></table></div>\n<p>During development, retain enough raw request and response data to replay a failed item. Redact credentials and avoid unnecessary sensitive data. A replay should inspect the existing task before submitting paid work again.</p>\n<h2 id=\"test-and-monitor-the-completed-workflow\">Test and monitor the completed workflow</h2>\n<p>Test one distinctive seed from intake through storage before scaling. Confirm the task checkpoint, bounded polling, normalized rows, idempotent reruns, validation failures, retry limits, and monitoring data.</p>\n<ol><li>Insert one distinctive test seed with one location, one language, one search engine, and status pending. Run the workflow manually. Expect a validated seed, stored DataForSEO task ID, bounded poll, normalized keyword items, and NocoDB rows linked to the task and run.</li><li>Confirm that Tasks contains the task ID, selected task type, submission time, polling details, and a secret-free payload. Confirm that creation, polling, and result validation distinguish transport success from task-level success.</li><li>Confirm that Keywords contains the expected natural_key, nullable metric fields, source task relation, and mapped SERP data. Run the same seed again. The row count should not increase; last_seen_at or changed metrics should update instead.</li><li>Insert a deliberately invalid test row separately. Confirm that validation stops it before task creation. If your environment supports mocked responses or a controlled temporary failure, verify that retries stop at their limit and leave the task diagnosable.</li><li>Add monitoring before scaling. Track submitted, completed, failed, timed-out, normalized, inserted, and updated counts. Alert on repeated task errors, rising timeouts, authentication failures, and runs that exceed task or spend caps. Keep failed executions available long enough to inspect the path from seed to DataForSEO task to NocoDB write.</li><li>Scale only after the one-seed rerun test passes. Increase batch size or concurrency gradually. Check current DataForSEO limits, quotas, pricing, and n8n execution behavior in the official documentation. If a larger run fails, return to the last verified batch and fix the checkpoint that exposed the problem.</li></ol>\n<p>The retrieved n8n material presents an existing workflow involving AI-generated keyword ideas, DataForSEO analytics, and NocoDB storage. It can help compare architecture, but it does not replace verification of current API and node details.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>The workflow is working when one seed creates a stored task, a completed or explicitly failed polling record, normalized keyword rows, and one NocoDB row per natural key. A second run updates those rows instead of duplicating them. Invalid inputs, delayed tasks, provider errors, and NocoDB failures remain visible and bounded.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"should-task-creation-and-result-retrieval-be-separate-n8n-steps\">Should task creation and result retrieval be separate n8n steps?</h3>\n<p>Yes. Save the task ID first, wait, and then poll the documented result endpoint within a bounded retry path. Separate checkpoints make delayed results visible. They also prevent a second task after an uncertain network timeout.</p>\n<p>Keep the original task available for inspection before retrying paid work.</p>\n<h3 id=\"what-should-happen-when-dataforseo-returns-no-volume-or-cpc\">What should happen when DataForSEO returns no volume or CPC?</h3>\n<p>Store the metric as <code>null</code>, not zero, unless the provider explicitly returns zero. Zero and unavailable mean different things. Keep the raw response during development because availability can depend on the selected endpoint, location, language, or data source.</p>\n<h3 id=\"can-the-keyword-alone-be-the-nocodb-unique-key\">Can the keyword alone be the NocoDB unique key?</h3>\n<p>No. Use a key containing the source, location, language, search engine, device, and normalized keyword. The same phrase can produce different results in different contexts. The composite <code>natural_key</code> keeps reruns idempotent.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://n8n.io/workflows/3908-comprehensive-seo-keyword-research-with-openai-and-dataforseo-analytics-to-nocodb\" target=\"_blank\" rel=\"noopener noreferrer\">Comprehensive SEO keyword research with OpenAI &amp; DataForSEO analytics to NocoDB | n8n workflow template</a> (n8n.io)</li><li><a href=\"https://n8n.io/workflows/3908\" target=\"_blank\" rel=\"noopener noreferrer\">Comprehensive SEO keyword research with OpenAI &amp; DataForSEO analytics to NocoDB | n8n workflow template</a> (n8n.io)</li><li><a href=\"https://n8nworkflows.xyz/workflows/comprehensive-seo-keyword-research-with-openai-dataforseo-analytics-to-nocodb-3908\" target=\"_blank\" rel=\"noopener noreferrer\">Comprehensive SEO Keyword Research with OpenAI &amp; DataForSEO Analytics to NocoDB | N8N Workflows</a> (n8nworkflows.xyz)</li></ul>"
  }
];

  function getInitials(name) {
    return String(name || 'TT')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(function (part) {
        return part.charAt(0).toUpperCase();
      })
      .join('');
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getCategoryById(id) {
    return CATEGORIES.find(function (cat) {
      return cat.id === id;
    }) || null;
  }

  function getArticleBySlug(slug) {
    if (!ARTICLES.length) return null;
    if (!slug) return ARTICLES[0];
    return ARTICLES.find(function (article) {
      return article.slug === slug;
    }) || null;
  }

  function getCategoryCount(categoryId) {
    if (!categoryId || categoryId === 'all') return ARTICLES.length;
    return ARTICLES.filter(function (a) {
      return a.category === categoryId;
    }).length;
  }

  function articleUrl(slug) {
    return BASE_PREFIX + 'articles/' + encodeURIComponent(slug) + '.html';
  }

  function categoryUrl(catId) {
    return BASE_PREFIX + 'category.html?cat=' + encodeURIComponent(catId);
  }

  function imageUrl(path) {
    if (!path) return '';
    if (/^(https?:)?\/\//.test(path)) return path;
    return BASE_PREFIX + path;
  }

  function renderArticleCard(article) {
    var url = articleUrl(article.slug);
    var catUrl = categoryUrl(article.category);
    var imgSrc = imageUrl(article.image);
    var authorName = (article.author && article.author.name) || 'Editorial Desk';
    var initials = getInitials(authorName);

    return (
      '<article class="article-card" data-category="' + escapeHtml(article.category) + '">' +
        '<a class="article-card__media" href="' + url + '" aria-label="Read ' + escapeHtml(article.title) + '">' +
          '<img src="' + escapeHtml(imgSrc) + '" alt="' + escapeHtml(article.imageAlt || article.title) + '" width="948" height="548" loading="lazy" referrerpolicy="no-referrer">' +
        '</a>' +
        '<div class="article-card__body">' +
          '<div class="article-card__top">' +
            '<a class="badge" href="' + catUrl + '">' + escapeHtml(article.categoryLabel) + '</a>' +
            '<span class="reading-time"><i data-lucide="clock" aria-hidden="true"></i>' + escapeHtml(article.readingTime) + '</span>' +
          '</div>' +
          '<h3 class="article-card__title">' +
            '<a href="' + url + '">' + escapeHtml(article.title) + '</a>' +
          '</h3>' +
          '<p class="article-card__excerpt">' + escapeHtml(article.excerpt) + '</p>' +
          '<div class="article-card__footer">' +
            '<div class="author-inline">' +
              '<span class="author-avatar author-avatar--sm" aria-hidden="true">' + escapeHtml(initials) + '</span>' +
              '<div class="author-meta">' +
                '<span class="author-name">' + escapeHtml(authorName) + '</span>' +
                '<span class="publish-date">' + escapeHtml(article.displayDate) + '</span>' +
              '</div>' +
            '</div>' +
            '<a class="section-link" href="' + url + '" aria-label="Open ' + escapeHtml(article.title) + '">Read <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  global.THINK_TECH_DATA = {
    categories: CATEGORIES,
    articles: ARTICLES,
    helpers: {
      getInitials: getInitials,
      escapeHtml: escapeHtml,
      getCategoryById: getCategoryById,
      getArticleBySlug: getArticleBySlug,
      getCategoryCount: getCategoryCount,
      articleUrl: articleUrl,
      categoryUrl: categoryUrl,
      imageUrl: imageUrl,
      renderArticleCard: renderArticleCard
    }
  };
})(window);
