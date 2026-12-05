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
    "date": "2026-12-05",
    "displayDate": "Dec 5, 2026",
    "readingTime": "7 min read",
    "wordCount": 1583,
    "image": "assets/images/n8n-webhooks-cover.jpg",
    "imageAlt": "Minimalist developer workstation showing webhook API payload routing architecture",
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
    "contentHtml": "<p class=\"article-lead\">HTTP 413 Payload Too Large means a component rejected a request because its body exceeded a configured limit. With an n8n webhook, that component could be n8n, a reverse proxy, a managed platform, or another service. Use the response, route, and logs to find it. Then raise only the smallest relevant finite limit, or move large uploads elsewhere.</p>\n<h2 id=\"what-you-observe\">What you observe</h2>\n<p>A webhook that worked before may return 413 when the request gets larger. A small JSON request can succeed while a multipart form, binary upload, base64 value, or large JSON array fails. The status code alone doesn&#x27;t identify the rejecting layer.</p>\n<p>A request may pass through DNS, a CDN or WAF, a load balancer, a managed platform, a reverse proxy, and n8n. If an n8n HTTP Request node receives 413 from another service, that remote service rejected n8n&#x27;s outgoing request. Changing an inbound webhook setting won&#x27;t fix it.</p>\n<p>Self-hosted n8n can also reject large data internally. The caller may not always receive a clean 413. In a report using n8n 2.41.5 behind Nginx, Nginx returned an HTML 413 before n8n logged the request. An n8n webhook limit instead produced HTTP 500 for the caller and a related server-log error. Treat 413 as a symptom, not proof of the source.</p>\n<h2 id=\"before-you-start-locate-the-rejecting-layer\">Before you start: locate the rejecting layer</h2>\n<p>First, identify which component rejected the request. Save the current configuration and capture the complete response. A proxy-branded HTML page, a Server header naming a proxy, or a platform-specific error page can help. Avoid repeated large-file retries during diagnosis. They can fill logs or trigger rate limits.</p>\n<ol><li>Map the route used by the sender. Identify the hostname and DNS target. Then check for a CDN, WAF, load balancer, ingress controller, managed platform, Nginx, Apache HTTP Server, Traefik, or another proxy.</li><li>Confirm which container, pod, or n8n instance should receive the webhook. A Docker or Kubernetes memory setting isn&#x27;t the same as an HTTP body-size limit.</li><li>Send a harmless small JSON request with the expected authentication. This confirms routing and credentials. It doesn&#x27;t prove that multipart or binary requests are allowed.</li><li>Compare access and application logs for the same request. If a proxy records 413 and n8n has no matching entry, a proxy or platform stopped the request first. If n8n logs a body-size error, inspect its current payload setting. If only an HTTP Request node reports 413, inspect the remote API&#x27;s response headers and documentation.</li></ol>\n<div class=\"table-wrap\"><table><thead><tr><th>Evidence</th><th>Likely rejecting layer</th><th>Next check</th></tr></thead><tbody><tr><td>Proxy-branded HTML 413</td><td>Nginx, Apache, Traefik, CDN, or ingress</td><td>Proxy and platform logs</td></tr><tr><td>No n8n log entry</td><td>Component before n8n</td><td>Reverse proxy, load balancer, or host</td></tr><tr><td>n8n error in the server log</td><td>n8n runtime</td><td>Current n8n payload setting</td></tr><tr><td>413 inside an HTTP Request node</td><td>Remote API</td><td>That API&#x27;s request limit</td></tr><tr><td>Small JSON works, file upload fails</td><td>Format or body-size limit</td><td>Multipart, binary, and encoding size</td></tr></tbody></table></div>\n<p>Managed services may impose limits you can&#x27;t change. Check the current official documentation for the exact n8n Cloud plan, CDN, load balancer, Kubernetes ingress, Cloud Run, Azure, or other platform in the route. Record the old configuration. Confirm that you can reload or restart the affected service before editing it.</p>\n<h2 id=\"fix-the-layer-that-rejected-the-request\">Fix the layer that rejected the request</h2>\n<p>Change one setting at a time, beginning with the smallest relevant component. After each change, reload or restart only the required service. Then repeat the controlled check described in the next section.</p>\n<p>For self-hosted n8n, inspect the environment variables supported by your exact n8n version. Recent material identifies N8N_PAYLOAD_SIZE_MAX and reports a 16 MiB default in n8n 2.41.5. Another source describes N8N_MAX_PAYLOAD_SIZE and a different default. Because the names and defaults conflict, don&#x27;t copy either value blindly. Confirm the supported variable, unit, scope, and restart requirement in the current official n8n documentation for the deployed version.</p>\n<p>If Nginx is in front of n8n, inspect the active server and location block that proxies the webhook. The usual directive is client_max_body_size. In the reported Nginx setup, its default was 1 MB. Set a deliberate finite value in the correct virtual host, validate the configuration, and reload Nginx. If the reload fails or you changed another virtual host, the request will behave as before.</p>\n<p>For Apache HTTP Server, check LimitRequestBody in the active virtual host or directory configuration. For Traefik, inspect the middleware and entry point attached to the webhook router. The syntax depends on whether Traefik uses Docker labels, a file provider, Kubernetes IngressRoute, or another provider. Verify it against the current official documentation for that deployment.</p>\n<p>For another reverse proxy or ingress controller, check the body-size control on the active route. On a managed platform, check its maximum request body, timeout, proxy, and function or container limits. n8n Cloud doesn&#x27;t provide the same server-level access as a self-hosted instance. Check the current n8n Cloud documentation or support channel for the applicable limit.</p>\n<p>If the smallest relevant limit changes nothing, stop increasing limits. Return to the topology and logs. A different proxy, a platform ceiling, or a larger-than-measured request may be responsible.</p>\n<h2 id=\"reduce-the-payload-or-move-the-file-transfer\">Reduce the payload or move the file transfer</h2>\n<p>A file&#x27;s disk size isn&#x27;t necessarily its HTTP request size. JSON adds syntax and field names. Multipart forms add boundaries and part headers. Base64 turns binary data into text before JSON adds its structure. The receiving limit therefore applies to the complete encoded request, not only the original file.</p>\n<p>Reduce the request before raising limits:</p>\n<ul><li>Send only the fields the workflow needs.</li><li>Batch large record sets instead of posting one unbounded array.</li><li>Use compression only when the receiver supports the chosen encoding.</li><li>Avoid base64 when the receiving API accepts binary or multipart data directly.</li><li>Remove duplicated metadata and unused file content.</li></ul>\n<p>For a large file, upload it to object storage and send n8n a reference, such as a URL, object key, checksum, and metadata. A pre-signed upload URL lets the client upload without exposing permanent storage credentials. A separate upload service can handle authentication, virus scanning, file validation, and resumable or multipart uploads.</p>\n<p>If the receiving API rejects the request, use its documented chunked or multipart upload. You can also send bounded batches that fit its published constraints. Raising n8n&#x27;s limit doesn&#x27;t change the recipient&#x27;s limit.</p>\n<h2 id=\"verify-the-fix-without-accepting-unsafe-uploads\">Verify the fix without accepting unsafe uploads</h2>\n<p>Verify the change with controlled requests. Keep the new limit finite, test the real upload format, and check both logs and resource use. A successful small JSON request proves only that routing and authentication still work; it doesn&#x27;t prove that larger or different requests are safe.</p>\n<p>Don&#x27;t set the body limit to unlimited just to make the error disappear. Larger requests can increase memory use, execution data, proxy buffering, timeout risk, storage growth, and denial-of-service exposure.</p>\n<ol><li>Send the original small JSON request. Confirm that routing and authentication still work.</li><li>Send a controlled test body just below the intended finite limit. Use test data rather than sensitive files. Set the correct Content-Type.</li><li>Increase the body in small steps until you confirm the intended boundary. Stop if latency, memory use, timeouts, or error rates rise unexpectedly.</li><li>Test the real format separately. JSON, multipart form data, and binary requests can use different parsing paths and produce different effective sizes.</li><li>Check the response status, headers, body, proxy logs, n8n logs, execution data, and elapsed time. If the proxy still returns 413, inspect the active route and reload result. If n8n now receives the request but fails internally, stop raising the proxy limit. Troubleshoot n8n or workflow memory instead.</li><li>Repeat the test after the next service restart or deployment. This confirms that the setting isn&#x27;t only a temporary runtime change.</li></ol>\n<p>Before accepting larger uploads, keep these controls in place:</p>\n<ul><li>Set a finite maximum body size.</li><li>Require webhook authentication or a signed request.</li><li>Allow expected content types and validate file signatures, not only extensions.</li><li>Apply request timeouts, rate limits, and concurrency controls.</li><li>Enforce storage quotas and clean up abandoned uploads.</li><li>Scan or isolate untrusted files before downstream processing.</li><li>Prevent filenames, paths, and metadata from controlling storage locations.</li><li>Keep a rollback copy of the configuration and define when to revert.</li></ul>\n<p>If the upload is optional for the automation, the safer reversible choice is often to restore the smaller limit and move the files to object storage.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Start with the response, route, and logs to identify the rejecting layer. Make one finite, version-appropriate change there. Verify it with controlled requests. If large files become the webhook&#x27;s main purpose, use object storage or a dedicated upload service instead.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"does-an-http-413-always-come-from-n8n\">Does an HTTP 413 always come from n8n?</h3>\n<p>No. Nginx, Apache, Traefik, a CDN, load balancer, managed platform, n8n, or the remote API can return it. Response headers, branded error pages, proxy logs, and n8n logs help locate the refusal. If n8n has no log entry, the request probably stopped earlier.</p>\n<h3 id=\"why-does-a-small-json-webhook-work-while-a-file-upload-fails\">Why does a small JSON webhook work while a file upload fails?</h3>\n<p>A small request proves only that routing and authentication work. Multipart boundaries, binary fields, base64 encoding, field names, and file content increase the effective request size. Test the actual upload format and check every proxy, platform, and n8n limit on that route.</p>\n<h3 id=\"should-i-make-the-n8n-webhook-payload-limit-unlimited\">Should I make the n8n webhook payload limit unlimited?</h3>\n<p>No. Use a finite limit that fits the workflow. Authenticate the endpoint, validate content, and apply timeouts and rate limits. For larger files, use object storage or a pre-signed upload URL.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://flowtemplates.app/n8n-request-entity-too-large\" target=\"_blank\" rel=\"noopener noreferrer\">n8n 413 Request Entity Too Large: Which Limit You Hit</a> (flowtemplates.app)</li><li><a href=\"https://flowgenius.in/payload-size-limit\" target=\"_blank\" rel=\"noopener noreferrer\">How to Fix n8n webhook payload too large Error - flowgenius.in</a> (flowgenius.in)</li><li><a href=\"https://getflowkit.fr/en/blog/n8n-erreur-413-payload-trop-volumineux\" target=\"_blank\" rel=\"noopener noreferrer\">Fixing n8n error 413: payload too large | FlowKit</a> (getflowkit.fr)</li></ul>",
    "heroRole": "main",
    "trendingRank": 1,
    "popularRank": 1
  },
  {
    "id": "art-02",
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
    "date": "2026-12-04",
    "displayDate": "Dec 4, 2026",
    "readingTime": "9 min read",
    "wordCount": 1878,
    "image": "assets/images/docker-ufw-firewall-cover.jpg",
    "imageAlt": "Architectural visualization of Docker container networking and Linux UFW firewall barrier",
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
    "contentHtml": "<p class=\"article-lead\">Docker is usually not ignoring UFW; a published port can be destination-translated and sent through the kernel’s <code>FORWARD</code> path instead of the ordinary UFW <code>INPUT</code> path. Preserve SSH and capture the current state first, then use the narrowest durable fix: bind the port to <code>127.0.0.1</code> or a private address, restrict its source traffic, or add a controlled Docker-aware forwarding policy.</p>\n<h2 id=\"why-the-container-is-reachable-despite-your-ufw-rule\">Why the container is reachable despite your UFW rule</h2>\n<p>“Docker bypassing UFW” usually means the port is published through Docker’s bridge and forwarding rules, not that every UFW rule has failed. A declaration such as -p 8080:80 or ports: - &quot;8080:80&quot; commonly publishes the host port on all host addresses unless you specify a bind address. Docker then creates netfilter rules for destination translation and forwarding. This is Docker’s normal design, not proof that the application itself is listening on the public interface.</p>\n<p>A normal host service may be checked through the host’s INPUT path. An externally published container port can instead arrive on a network interface, be translated to the container’s bridge address, and traverse FORWARD. That is why ufw deny 8080 may not stop a Docker-published port when the Docker rules are processed outside the UFW input policy.</p>\n<p>Reproduce the exposure from a genuinely separate network, such as another server or a mobile connection:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">nc -vz SERVER_IP PORT\ncurl --connect-timeout 5 http://SERVER_IP:PORT</code></pre></div>\n<p>Use the command appropriate for the service. Testing from the host can mislead you because loopback traffic and local routing do not represent an Internet client. A port published on 0.0.0.0 is exposed by declaration, before UFW’s intended access policy is considered.</p>\n<p>Keep the layers separate: the application may be listening inside the container; Docker may publish it; Ubuntu may forward it; or AWS, Azure, Hetzner, a router, load balancer, or another upstream firewall may allow or block traffic before Ubuntu sees it.</p>\n<h2 id=\"before-changing-anything-protect-ssh-and-capture-the-current-state\">Before changing anything, protect SSH and capture the current state</h2>\n<p>Keep the current SSH session open and establish a second session before changing firewall or networking policy. Do not casually restart networking over remote SSH. Have a provider console, serial console, or another tested recovery route available if possible.</p>\n<p>Record the SSH port and current client address, and preserve the existing SSH allow rule. Then capture the relevant host, UFW, Docker, socket, interface, and route state:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">sudo ufw status verbose\nsudo ufw show raw\nsudo docker version\nsudo docker ps --format &#x27;table {{.Names}}\\t{{.Ports}}\\t{{.Networks}}&#x27;\nsudo docker network ls\nsudo ss -lntup\nip -br address\nip route\nsudo docker inspect CONTAINER_NAME</code></pre></div>\n<p>Replace CONTAINER_NAME with the actual container name. In docker ps, look for values such as 0.0.0.0:8080-&gt;80/tcp, [::]:8080-&gt;80/tcp, or 127.0.0.1:8080-&gt;80/tcp. The first forms indicate wildcard host exposure; the last restricts the published host side to loopback.</p>\n<p>Save the Compose file or docker run command that defines the port mapping. That declaration must be the source of truth, because recreating a container can undo a manual workaround. Before editing UFW, Docker, iptables, or nftables, record the current rules using the backend your installation uses. Ubuntu and Docker versions can differ in whether commands display iptables compatibility rules backed by nftables, so verify the active backend and the current official documentation for your installed versions in 2026.</p>\n<p>Do not flush iptables, nftables, UFW, or Docker chains as a first fix. A flush can remove SSH access and Docker’s required networking rules without giving you a reliable rollback.</p>\n<h2 id=\"trace-one-connection-from-the-client-to-the-container\">Trace one connection from the client to the container</h2>\n<p>Trace the same destination port from the host, a client that should be allowed, and a client that should be denied. The host result alone is not enough.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Check</th><th>Command or evidence</th><th>What it tells you</th></tr></thead><tbody><tr><td>Published bind</td><td>docker ps, Compose file, docker inspect</td><td>Which host address and port Docker exposes</td></tr><tr><td>Host socket</td><td>ss -lntup</td><td>Whether a host process is listening, and on which address</td></tr><tr><td>Container address</td><td>docker inspect</td><td>The bridge IP and container port</td></tr><tr><td>Packet interface</td><td>ip -br address, packet capture if needed</td><td>Whether traffic arrives on public, private, or loopback interface</td></tr><tr><td>Forwarding rules</td><td>ufw show raw, iptables/nftables inspection</td><td>Which chain sees translated traffic</td></tr><tr><td>Upstream result</td><td>Cloud or router logs and policy</td><td>Whether traffic is filtered before Ubuntu</td></tr><tr><td>Application result</td><td>Container logs and local request</td><td>Whether the service accepts the connection</td></tr></tbody></table></div>\n<p>Inspect the declaration first. A Compose entry like &quot;127.0.0.1:8080:80&quot; is materially different from &quot;8080:80&quot;. Then compare the host socket with the container mapping:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">sudo docker port CONTAINER_NAME\nsudo docker inspect -f &#x27;{{json .NetworkSettings.Ports}}&#x27; CONTAINER_NAME\nsudo ss -lntup | grep &#x27;:8080&#x27;\nsudo docker inspect -f &#x27;{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}&#x27; CONTAINER_NAME</code></pre></div>\n<p>Replace 8080 with the published port. If ss shows a wildcard Docker listener and an external client connects, the bind declaration already explains broad exposure. If there is no host listener but Docker’s published mapping exists, inspect Docker’s netfilter rules rather than assuming the application is unreachable.</p>\n<p>For a live trace, capture the relevant traffic while making one test connection from the separate client:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">sudo tcpdump -ni any &#x27;tcp port 8080&#x27;</code></pre></div>\n<p>If packets appear on the public interface, Ubuntu received them. If they never appear, inspect the AWS, Azure, Hetzner, router, load balancer, DNS target, and client-network controls. A cloud or upstream rule can permit or block traffic before Ubuntu sees it, so host counters alone do not prove Docker is responsible. If packets arrive and the container responds, compare the forwarding path and Docker chains with the UFW policy. Exact chain names and backend output vary by installation; identify the active path before writing a rule.</p>\n<figure class=\"article-inline-figure\"><img src=\"{{BASE}}assets/images/n8n-security-auth-cover.jpg\" alt=\"An Ubuntu server terminal shows a Docker container with a published port and firewall state.\" width=\"1200\" height=\"675\" loading=\"lazy\"><figcaption>An Ubuntu server terminal shows a Docker container with a published port and firewall state.</figcaption></figure>\n<h2 id=\"apply-the-smallest-fix-for-the-exposure-you-actually-want\">Apply the smallest fix for the exposure you actually want</h2>\n<p>Choose the correction from the intended audience for the service. Binding is usually the cleanest fix because it removes unwanted exposure from the Docker declaration.</p>\n<ol><li>If only the host should use the service, bind the published port to loopback.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Docker run</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker run -p 127.0.0.1:8080:80 IMAGE_NAME</code></pre></div>\n<p>For Compose, use the equivalent declaration:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Docker Compose</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-yaml\">services:\n  app:\n    ports:\n      - &quot;127.0.0.1:8080:80&quot;</code></pre></div>\n<p>Recreate the container through the normal deployment process. A host reverse proxy can then reach 127.0.0.1:8080, while remote clients cannot use that published port directly. Test from a separate network as well as from the host.</p>\n<ol start=\"2\"><li>If the service is needed on one private network, bind it to the host’s private address instead of 0.0.0.0.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Docker Compose</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-yaml\">services:\n  app:\n    ports:\n      - &quot;PRIVATE_HOST_IP:8080:80&quot;</code></pre></div>\n<p>Use the address shown by ip -br address. A private bind is not automatically safe if that network is shared or routed broadly, so restrict the private network’s source ranges at the cloud, router, or host layer.</p>\n<ol start=\"3\"><li>If the service is public but should accept only a small source set, apply source filtering at the layer that sees the packet. A cloud security group or provider firewall can be the first control; UFW or a Docker-aware forwarding policy can provide defense in depth. These controls are separate from Docker’s host rules.</li></ol>\n<p>The DOCKER-USER chain is a commonly used hook for filtering Docker-forwarded traffic before Docker’s own later rules. A controlled policy can allow required source addresses and drop the rest, but the exact commands depend on interface names, Docker networks, IPv4 versus IPv6, and whether the system uses iptables-nft or native nftables. Preserve an SSH exception, test during a maintenance window, and manage the policy through the UFW integration or configuration-management method used by the installation.</p>\n<p>Do not disable Docker’s networking rule management merely to make ufw status look complete. That can break published ports and bridge connectivity. If UFW must govern forwarded Docker traffic, use a documented, version-matched integration or a carefully reviewed DOCKER-USER/nftables policy. Stop and roll back if the allowed test client fails or the SSH session becomes unstable.</p>\n<h2 id=\"verify-the-fix-and-confirm-it-survives-redeployment\">Verify the fix and confirm it survives redeployment</h2>\n<p>Test from both sides of the intended boundary. Use a separate allowed client for a service that should remain reachable and a separate denied client for a source that must be blocked.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Test</th><th>Expected result</th></tr></thead><tbody><tr><td>Host or approved private client</td><td>Service responds when access is intended</td></tr><tr><td>Unapproved remote client</td><td>Connection is refused or times out according to the policy</td></tr><tr><td>Public address from the host</td><td>Interpret carefully; local routing is not an external test</td></tr><tr><td>Container-local request</td><td>Application still works inside its intended network</td></tr><tr><td>IPv4 and IPv6 clients, if enabled</td><td>Both follow the intended exposure policy</td></tr></tbody></table></div>\n<p>Record the result with nc or curl, and watch container logs during the test. Then restart the container and repeat. Recreate it from Compose or the deployment command, because a temporary rule or hand-edited container may disappear. After any planned Docker restart, repeat the tests. Also verify that UFW remains enabled and that the policy is loaded after an Ubuntu reboot.</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">sudo ufw status verbose\nsudo docker compose config\nsudo docker compose up -d\nsudo docker ps --format &#x27;table {{.Names}}\\t{{.Ports}}&#x27;\ncurl --connect-timeout 5 http://SERVER_IP:8080</code></pre></div>\n<p>Run curl from the appropriate client, not automatically from the server. For non-HTTP services, use the matching client or nc.</p>\n<p>If the change causes trouble, restore the previous port mapping in the deployment declaration and recreate the container. If you added a dedicated firewall rule, remove that exact rule with the same managed tool that created it, after confirming the SSH allow rule remains. Do not flush chains. If remote access is lost, use the provider console or out-of-band recovery route and restore the saved configuration.</p>\n<p>Escalate the investigation when packets never reach Ubuntu, IPv6 behaves differently, Docker’s displayed mappings conflict with socket output, or native nftables and compatibility iptables show different policies. Those symptoms point to an upstream firewall, another network namespace, an application proxy, or a backend-specific rule—not necessarily a UFW failure. Check the current official Docker, Ubuntu, UFW, and cloud-provider documentation for the installed versions before making backend-level changes.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Start with the published bind address and the client’s packet path. If the service should be local or private, change the deployment declaration to bind it to <code>127.0.0.1</code> or a specific private address; otherwise apply a narrowly scoped forwarding policy. Keep the SSH recovery path and repeat the tests after recreation, restart, and reboot.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"why-does-ufw-deny-port-not-block-my-docker-container\">Why does <code>ufw deny PORT</code> not block my Docker container?</h3>\n<p>A published Docker port can be destination-translated and forwarded to the bridge, so the packet may not be governed by UFW’s ordinary <code>INPUT</code> rule. Check the published bind address and forwarding path first, then bind the port narrowly or apply a version-matched forwarding policy through a Docker-aware firewall hook.</p>\n<h3 id=\"what-is-the-safest-fix-for-a-container-that-should-only-be-used-locally\">What is the safest fix for a container that should only be used locally?</h3>\n<p>Bind the host side to <code>127.0.0.1</code>, such as <code>127.0.0.1:8080:80</code>, in the Docker or Compose declaration. Recreate the container and test from a genuinely separate network. A successful request from the host alone does not prove remote exposure.</p>\n<h3 id=\"can-i-fix-this-by-flushing-iptables-or-disabling-ufw\">Can I fix this by flushing iptables or disabling UFW?</h3>\n<p>No. Flushing rules can remove SSH access and Docker’s bridge networking, while disabling UFW hides the policy problem rather than narrowing exposure. Save the current state, preserve SSH, identify the active backend, and change only the specific bind or forwarding rule that controls the published port.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://oneuptime.com/blog/post/2026-03-02-ufw-docker-fix-bypassing-ufw-ubuntu/view\" target=\"_blank\" rel=\"noopener noreferrer\">How to Configure UFW with Docker on Ubuntu (Fix Docker Bypassing UFW)</a> (oneuptime.com)</li><li><a href=\"https://gearflowlab.com/docker-bypassing-ufw-firewall-ubuntu\" target=\"_blank\" rel=\"noopener noreferrer\">UFW Docker Firewall Bypass Fix: 127.0.0.1 &amp; DOCKER-USER</a> (gearflowlab.com)</li></ul>",
    "heroRole": "secondary",
    "trendingRank": 2,
    "popularRank": 2
  },
  {
    "id": "art-03",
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
    "date": "2026-12-03",
    "displayDate": "Dec 3, 2026",
    "readingTime": "9 min read",
    "wordCount": 1982,
    "image": "assets/images/coolify-deployment-cover.jpg",
    "imageAlt": "Modern server deployment architecture for Coolify and Traefik HTTPS routing",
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
    "contentHtml": "<p class=\"article-lead\">Coolify’s “503 no available server” usually means the reverse proxy received the HTTPS request but found no healthy application container to handle it. First, capture deployment, container, proxy, and host evidence. Then fix the cause, such as a stopped container, failed health check, wrong internal port, stale proxy state, or exhausted host resources. Avoid blindly restarting or redeploying.</p>\n<h2 id=\"what-the-503-means\">What the 503 means</h2>\n<p>A 503 usually means the request reached the proxy, commonly Traefik, but no healthy backend was available for the requested domain. The error does not prove that the application code is broken.</p>\n<p>The problem can be in several places:</p>\n<ul><li><strong>Proxy:</strong> The route is stale, the domain does not match, or the proxy cannot read Docker’s current state.</li><li><strong>Container:</strong> The deployment stopped, keeps restarting, or did not pass its health check.</li><li><strong>Application port:</strong> The process uses another port or listens only on 127.0.0.1, instead of an address reachable from the container network.</li><li><strong>Host:</strong> Docker cannot keep the container running because the server is unavailable or memory or disk is exhausted.</li></ul>\n<p>A valid DNS record and certificate only show that the request reached an HTTPS endpoint. They do not show that the application container answered it. The key question is whether the container is stopped, running but unhealthy, healthy but unreachable on the configured port, or healthy while the proxy has stale or incorrect routing.</p>\n<p>Do not redeploy first. A redeploy can replace the failed container and remove useful evidence. Record the current state, then make one reversible change at a time.</p>\n<h2 id=\"before-you-start-capture-evidence\">Before you start: capture evidence</h2>\n<p>Start with read-only checks. They show whether the failure is in deployment, the container, the proxy, or the host. Record the time, hostname, deployment name, and exact URL that returns the 503. Save screenshots or copy the relevant output.</p>\n<p>In Coolify, inspect the affected application and server:</p>\n<ul><li>Deployment status and the latest deployment log.</li><li>Container status and container logs.</li><li>Configured domain, selected server, HTTPS status, internal port, and health-check settings.</li><li>Maintenance Mode. If it is enabled intentionally, disable it only when maintenance is complete.</li><li>The selected server’s proxy logs. Coolify exposes them in the server’s proxy log view.</li></ul>\n<p>Check whether the container is running, healthy, unhealthy, or repeatedly restarting. A running container can still fail if its process has crashed, the health check fails, or the proxy cannot reach its listener.</p>\n<p>From an SSH session on the Coolify server, replace the placeholder with the container name or ID shown by Coolify. These commands inspect state; they do not restart the container.</p>\n<ol><li>Inspect the container state and recent output.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker ps -a --no-trunc\ndocker inspect &lt;container-name-or-id&gt;\ndocker logs --timestamps --tail=200 &lt;container-name-or-id&gt;</code></pre></div>\n<ol start=\"2\"><li>Check host capacity.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker system df\ndf -h\nfree -h\nuptime</code></pre></div>\n<ol start=\"3\"><li>Check listening ports on the host.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">ss -lntp</code></pre></div>\n<p>Preserve the proxy logs too. An old Docker API client error can mean that the proxy cannot communicate with Docker. A host-local localhost test does not prove that the public route works. The proxy may reach the application through a Docker network instead.</p>\n<h2 id=\"trace-the-request-before-changing-anything\">Trace the request before changing anything</h2>\n<p>Use the first failed check to choose the smallest repair. This sequence separates DNS and IP-family problems from HTTPS, proxy, container, application-port, and host-resource problems.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Observation</th><th>Likely layer</th><th>Next check</th></tr></thead><tbody><tr><td>DNS points elsewhere or one address fails</td><td>DNS or IP family</td><td>Compare A and AAAA records and test each address</td></tr><tr><td>HTTPS reaches a certificate but returns 503</td><td>Proxy-to-backend route</td><td>Read proxy logs and inspect container health</td></tr><tr><td>Container is stopped or restarting</td><td>Application or host</td><td>Read deployment and container logs</td></tr><tr><td>Container is healthy but the route fails</td><td>Port, domain, label, or proxy state</td><td>Compare Coolify settings with the process and proxy route</td></tr><tr><td>Health check is unhealthy</td><td>Health check or application response</td><td>Test the check inside the container</td></tr><tr><td>Proxy logs show Docker API errors</td><td>Proxy or Docker compatibility</td><td>Check current Coolify guidance for the installed version</td></tr><tr><td>Only IPv4 or IPv6 fails</td><td>DNS, firewall, or host routing</td><td>Test the failing address separately</td></tr></tbody></table></div>\n<ol><li>From a client outside the Coolify server, compare the hostname’s A and AAAA records with the server’s addresses. An old AAAA record can send IPv6 users to another host, even when IPv4 reaches the intended server.</li><li>Test both public HTTPS paths from the external client, not only from the Coolify host.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">curl -4 -vk https://app.example.com/\ncurl -6 -vk https://app.example.com/</code></pre></div>\n<p>A certificate and HTTP response prove that an HTTPS endpoint answered. They do not prove that the configured application container answered.</p>\n<ol start=\"3\"><li>In Coolify, compare the configured internal port with the port used by the process. A published host port and the internal application port are not necessarily the same.</li><li>If the image includes the required tool, inspect the listener inside the container.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker exec &lt;container-name-or-id&gt; sh -c &#x27;ss -lntp || netstat -lntp&#x27;</code></pre></div>\n<p>The process should use the configured application port and an address reachable from the container network. Listening only on 127.0.0.1 can make the process appear alive while blocking proxy access.</p>\n<ol start=\"5\"><li>If the container is healthy but the route still fails, check the exact domain spelling, selected server, and generated proxy route in Coolify. In a multi-server setup, traffic can reach a node without the deployment. Use the proxy log to see whether the hostname matched a route and whether a backend was available.</li></ol>\n<h2 id=\"apply-the-smallest-reversible-repair\">Apply the smallest reversible repair</h2>\n<p>Match the repair to the evidence. After each repair, verify the result before trying another one. This limits the risk of turning a narrow routing problem into a wider outage.</p>\n<h3 id=\"wrong-internal-port-or-bind-address\">Wrong internal port or bind address</h3>\n<p>If the process uses another port, correct the application’s internal port in Coolify or configure the application to use the port already set there. If it binds only to 127.0.0.1, configure it to listen on the container network interface, commonly 0.0.0.0, using the framework’s supported setting. Record the old value and relevant logs before redeploying.</p>\n<p>If the route works after this correction, keep the change and continue to verification. If it does not, return to the container health and proxy logs. Do not change several settings at once.</p>\n<h3 id=\"failed-health-check\">Failed health check</h3>\n<p>Read the health-check command, path, port, and response. They must match the application’s real endpoint and expected response. A minimal image may not include curl or wget, so a check that needs either tool can fail even when the application responds. Correct the image or health-check command when possible.</p>\n<p>Temporarily disabling a health check can confirm the diagnosis, but it can also route traffic to a broken process. Use it only as a test, record the original setting, and restore a meaningful check afterward.</p>\n<p>If disabling the check makes the route work, fix the check or its required tool. Redeploy if the image or deployment configuration changed. Confirm that the container becomes healthy before calling the repair complete. If the route still fails, re-enable the check and investigate the container, port, and proxy layers.</p>\n<h3 id=\"stopped-or-crash-looping-container\">Stopped or crash-looping container</h3>\n<p>Read the deployment and container logs before starting or redeploying anything. A missing environment variable, failed migration, invalid command, or application exception belongs in the deployment configuration or application release.</p>\n<p>If the logs show a transient host problem and resource checks show enough disk and memory, a controlled redeploy can be reasonable. Keep the previous image or release available for rollback. If the same failure returns, stop retrying and fix the reported application or host cause instead of creating more failed deployments.</p>\n<h3 id=\"stale-proxy-configuration-or-docker-communication\">Stale proxy configuration or Docker communication</h3>\n<p>If the container is healthy on the expected port and the domain is correct, inspect the proxy logs and generated route. A configuration refresh or application redeploy may regenerate the route. Restart only the affected proxy component when logs show stale state or a proxy-to-Docker communication problem.</p>\n<p>Do not restart every Docker and Coolify service blindly. This can turn a routing problem into a broader outage and discard useful timing evidence.</p>\n<p>If the proxy log contains an error such as client version ... is too old, check the current Coolify documentation for the installed version before changing proxy settings. Proxy configuration values are version-specific and should not be copied as universal settings.</p>\n<h3 id=\"resource-exhaustion-or-an-unavailable-host\">Resource exhaustion or an unavailable host</h3>\n<p>If disk is full, memory is exhausted, Docker cannot create the container, or the server is unavailable, stop redeploying. Preserve the logs and identify safe cleanup targets through the normal server-maintenance process.</p>\n<p>Removing images, volumes, or application data can cause data loss. Confirm what each item contains before deleting anything.</p>\n<p>After capacity or host availability is restored, start or redeploy only the affected application and watch the deployment log. If the host remains unavailable, changing the application’s port or proxy route will not solve the 503.</p>\n<h2 id=\"verify-recovery-from-inside-and-outside\">Verify recovery from inside and outside</h2>\n<p>A green deployment indicator is not enough. Recovery requires three checks: the container stays healthy, the application answers on its internal network, and the public hostname reaches the intended backend.</p>\n<ol><li>Check the container state and fresh logs. It should remain running, report the expected health state, and avoid repeated restarts.</li><li>Test the application from inside the container or its Docker network. Use the configured internal port and a health path the application supports. The exact command depends on the image and available tools. Do not replace this with a host-local test.</li><li>From an external client, test both address families over HTTPS.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">curl -4 -i https://app.example.com/health\ncurl -6 -i https://app.example.com/health\ncurl -4 -i https://app.example.com/\ncurl -6 -i https://app.example.com/</code></pre></div>\n<p>Use the application’s real health path. The result should contain the expected application response, not only a certificate exchange or generic proxy page. If there is no health endpoint, test a normal route and compare it with the intended application response.</p>\n<ol start=\"4\"><li>If DNS publishes both A and AAAA records, confirm that IPv4 and IPv6 reach the intended server and return the same expected application response. If one family still returns 503, compare its destination, firewall path, and proxy logs with the working family.</li><li>While making one request, watch the new proxy log entry. It should match the intended hostname and reach an available backend. Review deployment and container logs for errors that appeared after the repair.</li></ol>\n<p>If the 503 returns, roll back the last configuration or deployment change instead of stacking more changes. Preserve the deployment log, container inspection, container logs, proxy logs, DNS results, and resource output for the next investigation.</p>\n<figure class=\"article-inline-figure\"><img src=\"{{BASE}}assets/images/coolify-infrastructure-cover.jpg\" alt=\"A Coolify deployment page shows an HTTPS domain configured for an application.\" width=\"1200\" height=\"675\" loading=\"lazy\"><figcaption>A Coolify deployment page shows an HTTPS domain configured for an application.</figcaption></figure>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Start with evidence, then repair only the failed layer. The 503 is fixed when the container stays healthy, uses the configured internal port, the proxy selects the intended server, and both public IP paths return the expected application response.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"can-i-fix-this-coolify-503-by-restarting-the-proxy\">Can I fix this Coolify 503 by restarting the proxy?</h3>\n<p>Only restart the proxy when its logs point to stale routing or a Docker API communication problem. A restart will not fix a stopped container, failed health check, wrong internal port, full disk, or broken application configuration. Save the logs first, restart only the affected component, and test the public route immediately afterward.</p>\n<h3 id=\"why-is-my-container-running-but-coolify-still-shows-no-available-server\">Why is my container running but Coolify still shows no available server?</h3>\n<p>A running container may still be unusable. Its process may use the wrong port, bind only to <code>127.0.0.1</code>, fail the health check, or belong to another domain or server. Compare the configured port, health state, listener, domain, selected server, and proxy logs before redeploying.</p>\n<h3 id=\"should-i-disable-the-health-check-to-remove-the-503\">Should I disable the health check to remove the 503?</h3>\n<p>Use that only as a temporary diagnostic. If disabling it makes the route work, correct the health-check path, port, expected response, or missing tool, then restore a meaningful check. Leaving it disabled can send traffic to an application that runs but cannot serve requests.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://coolify.io/docs/troubleshoot/applications/no-available-server\" target=\"_blank\" rel=\"noopener noreferrer\">No Available Server Error | Coolify Docs</a> (coolify.io)</li><li><a href=\"https://selfhostguide.dev/fix/traefik-no-available-server-503\" target=\"_blank\" rel=\"noopener noreferrer\">Fix Traefik &quot;No Available Server&quot; 503 on Coolify | Self Host Guide</a> (selfhostguide.dev)</li><li><a href=\"https://github.com/coollabsio/documentation-coolify/tree/next/docs/troubleshoot/applications/no-available-server.md\" target=\"_blank\" rel=\"noopener noreferrer\">coolify-docs/docs/troubleshoot/applications/no-available-server.md at next · coollabsio/coolify-docs · GitHub</a> (github.com)</li></ul>",
    "heroRole": "secondary",
    "trendingRank": 3,
    "popularRank": 3
  },
  {
    "id": "art-04",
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
    "date": "2026-12-02",
    "displayDate": "Dec 2, 2026",
    "readingTime": "8 min read",
    "wordCount": 1832,
    "image": "assets/images/n8n-runtime-memory-cover.jpg",
    "imageAlt": "Minimalist glass and brushed aluminum blocks illustrating Node.js heap memory in Docker",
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
    "contentHtml": "<p class=\"article-lead\">In an n8n Docker container, “JavaScript heap out of memory” means Node.js hit its V8 heap limit while running a workflow. Confirm that first. Then set <code>NODE_OPTIONS=--max-old-space-size=...</code> in the Docker deployment configuration, recreate the container, and retest while watching container and host memory. If the workflow or its concurrency is too large, reduce that load instead of treating a larger heap as the complete fix.</p>\n<h2 id=\"identify-which-memory-limit-failed\">Identify which memory limit failed</h2>\n<p>First, identify whether Node.js, Docker, or the host ran out of memory. A fatal JavaScript heap message suggests V8 heap exhaustion. OOMKilled suggests Docker or the kernel killed the container. A lost connection or HTTP 503 alone does not identify the cause.</p>\n<p>Save the logs and execution details before changing settings. Check recent container output and Docker’s recorded state.</p>\n<ol><li>Read the recent n8n logs.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker logs --tail 100 n8n</code></pre></div>\n<p>A message containing JavaScript heap out of memory or Reached heap limit supports a V8 heap diagnosis. The exact wording can vary by Node.js version and failure path.</p>\n<ol start=\"2\"><li>Check whether Docker recorded an out-of-memory kill.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker inspect n8n --format=&#x27;{{.State.OOMKilled}} {{.State.ExitCode}}&#x27;</code></pre></div>\n<p>true for OOMKilled means Docker reports that the container was killed because of an out-of-memory condition. An exit code alone does not prove the cause.</p>\n<ol start=\"3\"><li>Watch memory while reproducing the problem.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker stats n8n</code></pre></div>\n<p>A climb toward the container limit supports a container-budget or workload-capacity problem. A fatal V8 message while Docker still shows room can mean Node.js hit its heap limit first. Both conditions can occur in one deployment.</p>\n<ol start=\"4\"><li>Check the host as well. Look for low available RAM, swapping, and kernel OOM messages. The host can be under pressure even when n8n is below its container limit. If the host begins swapping heavily, unrelated services are killed, or the container repeatedly restarts, stop the workload. Save the evidence before changing more settings.</li></ol>\n<div class=\"table-wrap\"><table><thead><tr><th>Signal</th><th>More likely explanation</th><th>Next check</th></tr></thead><tbody><tr><td>Fatal JavaScript heap message</td><td>Node.js V8 heap limit</td><td>Verify NODE_OPTIONS and inspect the workflow peak</td></tr><tr><td>OOMKilled is true</td><td>Container or host memory kill</td><td>Check the Docker limit, docker stats, and host pressure</td></tr><tr><td>Memory reaches the container limit</td><td>Container budget is too small for the peak</td><td>Reduce workload or concurrency before raising limits</td></tr><tr><td>Host swaps or other services fail</td><td>Insufficient host RAM or competing services</td><td>Stop the test and review the total host budget</td></tr></tbody></table></div>\n<h2 id=\"before-changing-the-heap-setting\">Before changing the heap setting</h2>\n<p>Use the deployment configuration that creates the n8n container. Changing an environment variable in your current shell or in a running process does not change an existing container. First, check the current setting, memory limit, and rollback path.</p>\n<ol><li>Inspect the environment received by the existing container.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker inspect n8n --format=&#x27;{{range .Config.Env}}{{println .}}{{end}}&#x27; | grep &#x27;^NODE_OPTIONS=&#x27;</code></pre></div>\n<p>If nothing prints, the running container did not receive NODE_OPTIONS. If an older value prints, the deployment file has not been applied.</p>\n<ol start=\"2\"><li>Record the current container statistics and configured memory limit.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker inspect n8n --format=&#x27;{{.HostConfig.Memory}}&#x27;\ndocker stats --no-stream n8n</code></pre></div>\n<p>A zero value for the configured memory field can mean Docker has no explicit container memory limit. It does not mean the host has unlimited usable RAM.</p>\n<ol start=\"3\"><li>Preserve a rollback path. Keep the previous Compose file or deployment definition. Do not remove containers or volumes as a first response. They may contain configuration or execution data. Adjust execution-data retention only with reference to your recovery requirements and the current n8n documentation. Do not delete execution data blindly.</li></ol>\n<h2 id=\"raise-node-js-heap-in-docker\">Raise Node.js heap in Docker</h2>\n<p>Raise the heap only when the checks point to V8 exhaustion and the container and host have headroom. --max-old-space-size uses megabytes. A value of 2048 asks Node.js to allow about 2 GB for its V8 old-generation heap. It does not reserve that amount. It also excludes memory used by n8n, Node.js, libraries, buffers, the operating system, and other processes.</p>\n<p>Do not copy 2048 blindly. The heap value must fit within the container’s available memory. Leave room for non-heap memory and services such as PostgreSQL, Redis, workers, and the reverse proxy. If the host is already short of RAM, a larger heap can cause an OOM kill, heavy swapping, or a wider outage.</p>\n<ol><li>For Docker Compose, place the setting under the n8n service’s environment section.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">compose.yaml</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-yaml\">services:\n  n8n:\n    image: n8nio/n8n:latest\n    environment:\n      - NODE_OPTIONS=--max-old-space-size=2048</code></pre></div>\n<p>The image tag and Compose resource-limit syntax must match your deployment. Check the current Docker Compose and n8n documentation if another configuration layer supplies environment variables or memory limits.</p>\n<ol start=\"2\"><li>For a standalone container, pass the same variable when creating the container.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker run --name n8n -e NODE_OPTIONS=--max-old-space-size=2048 n8nio/n8n:latest</code></pre></div>\n<ol start=\"3\"><li>Recreate the container after changing the environment configuration.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker compose up -d --force-recreate n8n</code></pre></div>\n<p>Use the project directory and service name from your deployment. Recreating reliably applies changed container environment settings. Changing the variable only in your shell does not alter an existing container. Do not remove volumes during this step.</p>\n<ol start=\"4\"><li>Verify the setting in the running container.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker exec n8n printenv NODE_OPTIONS\ndocker exec n8n node -p &quot;process.execArgv&quot;\ndocker exec n8n node -e &quot;console.log(process.env.NODE_OPTIONS); console.log(process.memoryUsage())&quot;</code></pre></div>\n<p>The first command should print the configured value. process.execArgv can omit options supplied through NODE_OPTIONS in some Node.js versions. The environment value is therefore the clearest check that the container received the setting. The memory command shows current process information, not the workload peak.</p>\n<ol start=\"5\"><li>If the expected value is missing, do not treat the change as applied. Inspect the rendered Compose configuration or platform deployment settings. Correct the source configuration, recreate the container again, and repeat the checks.</li></ol>\n<h2 id=\"reduce-workflow-memory-before-raising-the-limit-again\">Reduce workflow memory before raising the limit again</h2>\n<p>A larger heap does not make a large in-memory workload cheap. Review the failed execution and find the node where item counts, JSON size, or binary content first expands.</p>\n<p>Common memory-heavy patterns include:</p>\n<ul><li>Fetching a whole dataset instead of using pagination, filters, or a smaller response.</li><li>A Code node copying items, repeatedly joining arrays, or building a second large array while the first remains live.</li><li>Keeping every result in memory instead of processing smaller batches and releasing references.</li><li>Converting files to base64 or carrying binary data through nodes that do not need it.</li><li>Retaining large inputs and outputs in execution history longer than operational needs require.</li><li>Starting another scheduled execution before the previous one finishes.</li></ul>\n<p>Reduce the peak before increasing the limit again. Paginate upstream calls, filter fields, split batches, avoid unnecessary Code-node copies, and stream or externalize large files where the integration supports it. Processing one customer, file, or page at a time is generally easier to budget than one large in-memory collection.</p>\n<p>Lower concurrency while testing. One execution may fit, yet several overlapping executions may fail. If the same workflow shape repeatedly creates the spike, profile or rewrite the Code node, reduce the payload, or redesign the workflow. Do not use a larger heap only to delay the failure.</p>\n<h2 id=\"account-for-queue-mode-workers-task-runners-and-concurrency\">Account for queue mode, workers, task runners, and concurrency</h2>\n<p>Queue mode does not remove memory costs. It changes where some work runs. The main n8n process, each worker, task runners, Redis, PostgreSQL, and Docker overhead all need memory. More workers or higher worker concurrency can multiply simultaneous workflow peaks.</p>\n<p>Task runners can also change where Code-node work occurs. Check the current n8n documentation for your n8n version and deployment mode before assuming memory belongs only to the main container.</p>\n<p>Build the budget around intended peak use, not idle usage. Include the main process, every worker, task-runner processes, queue and database services, other containers, and the operating system. If the container or host becomes unstable when workers or concurrency increase, lower those settings first. Add host memory only after measuring the total deployment requirement and confirming that the workload itself is not unnecessarily large.</p>\n<h2 id=\"validate-the-fix-safely\">Validate the fix safely</h2>\n<p>Validate the change as a controlled test. Use a representative path and payload shape, but reduce item count or concurrency first if the test could affect production data. Keep the old deployment definition so you can revert.</p>\n<ol><li>Run the smallest representative workload. Use the node path that triggered the error and an approximate payload shape. Avoid a destructive production run unless you have a recovery path.</li><li>Follow the n8n logs during the run.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker logs -f n8n</code></pre></div>\n<p>A useful result is a completed execution without a new fatal heap message or repeated restart. A clean log does not prove that the host has enough capacity.</p>\n<ol start=\"3\"><li>Watch the container during the peak.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">docker stats n8n</code></pre></div>\n<p>Record the memory trend instead of relying on an idle snapshot. Check host RAM and swap, plus PostgreSQL, Redis, workers, and other containers. Stop the test if the container reaches its limit, the host starts swapping heavily, or unrelated services become unstable.</p>\n<ol start=\"4\"><li>Inspect execution data. Identify where item counts, JSON size, or binary content expands. Confirm that execution-history retention still matches operational and recovery needs. A successful run is not a complete fix if it leaves an unsafe amount of data behind.</li><li>Test the intended overlap. Run the workflow at its real schedule and concurrency. Include queue mode, worker count, task-runner settings, and per-worker concurrency. These settings belong in the same memory calculation.</li><li>Verify the deployment configuration after a normal redeploy. Confirm that NODE_OPTIONS, concurrency settings, worker settings, and workflow changes still exist after the deployment process creates the container again.</li></ol>\n<p>If the heap message disappears but Docker reports OOMKilled, the host swaps, or unrelated services become unstable, the heap change did not solve the problem. Revert it, save the logs and statistics, and address the workflow peak, container budget, or host capacity instead.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Start with the evidence. Distinguish a V8 heap failure from a container or host memory kill. Then apply <code>NODE_OPTIONS</code> through the Docker deployment configuration, recreate and verify the container, and retest the real workload. If the workload remains too large or too concurrent, reduce it before raising the limit again.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"do-i-need-to-recreate-the-n8n-container-after-changing-node-options\">Do I need to recreate the n8n container after changing <code>NODE_OPTIONS</code>?</h3>\n<p>Normally, yes. Update the deployment configuration, recreate the container, and verify the result with <code>docker exec n8n printenv NODE_OPTIONS</code>. Changing a variable in your current shell does not modify an existing container.</p>\n<h3 id=\"what-is-the-difference-between-javascript-heap-out-of-memory-and-oomkilled\">What is the difference between JavaScript heap out of memory and <code>OOMKilled</code>?</h3>\n<p>A JavaScript heap error means Node.js could not allocate more managed V8 heap space. <code>OOMKilled</code> means Docker reports that the container was killed because of an out-of-memory condition. The first often leaves a fatal JavaScript message. The second can appear as an abrupt stop, so check logs, Docker state, container statistics, and host memory together.</p>\n<h3 id=\"should-i-raise-the-heap-or-lower-n8n-concurrency\">Should I raise the heap or lower n8n concurrency?</h3>\n<p>Lower concurrency when executions overlap or the container and host are near their limits. Raise the heap only when the evidence points to V8 reaching its limit and safe headroom exists. Queue mode, workers, task runners, and concurrency multiply simultaneous memory use, so a larger heap can worsen an unstable deployment.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://accuweb.cloud/resource/cs/n8n-workflow-out-of-memory\" target=\"_blank\" rel=\"noopener noreferrer\">n8n Workflow Running Out of Memory? Find and Fix the Cause</a> (accuweb.cloud)</li></ul>",
    "trendingRank": 4,
    "popularRank": 4
  },
  {
    "id": "art-05",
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
    "date": "2026-12-01",
    "displayDate": "Dec 1, 2026",
    "readingTime": "7 min read",
    "wordCount": 1517,
    "image": "assets/images/n8n-workflows-editor-cover.jpg",
    "imageAlt": "Clean developer desk with open laptop displaying webhook routing configuration",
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
    "contentHtml": "<p class=\"article-lead\">An n8n “webhook not registered” 404 means n8n received the request, but no registered webhook matched its URL and HTTP method. Compare the Webhook node’s test or production URL, method, and path. Then confirm that the workflow is listening or published before changing proxy or container settings.</p>\n<h2 id=\"what-the-404-means\">What the 404 means</h2>\n<p>A registration 404 usually appears before the workflow runs. n8n first selects the URL family: /webhook-test/ or /webhook/. It then matches the request’s HTTP method and path.</p>\n<p>This differs from an application-level 404. If the Webhook node creates an execution and a later node or downstream API returns “not found,” the route reached your workflow. Debug that later node instead.</p>\n<p>Start with a read-only comparison. Record:</p>\n<ul><li>The complete public URL, host, and path</li><li>The HTTP method and response body</li><li>Whether the URL contains /webhook/ or /webhook-test/</li><li>Any redirect shown by the client</li><li>Which n8n instance answered the request</li></ul>\n<p>Do not delete or recreate the workflow while these values are unknown.</p>\n<h2 id=\"before-you-change-anything-test-or-production\">Before you change anything: test or production?</h2>\n<p>A test webhook exists only while the editor is waiting for a test event. A production webhook exists for the published workflow; older n8n interfaces may call that state <strong>Active</strong>. These URL families are not interchangeable.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Request target</th><th>Registration condition</th><th>Correct action</th></tr></thead><tbody><tr><td>/webhook-test/...</td><td>A test listener is running</td><td>Click <strong>Listen for test event</strong>, then send the request immediately</td></tr><tr><td>/webhook/...</td><td>The workflow is published or active</td><td>Publish or activate the workflow, then call this URL</td></tr></tbody></table></div>\n<p>If an external service receives the test URL and sends the request later, the listener may have stopped waiting. For a manual request, start the listener immediately before sending it. Otherwise, give the service the production URL.</p>\n<p>Open the workflow and check the current state label in your installed n8n version. Save it, then publish or activate it as appropriate. Production calls generally appear in <strong>Executions</strong>, not as a live test on the editor canvas.</p>\n<p>Also check the hostname. A local container, staging domain, n8n Cloud workspace, or second self-hosted instance can have different registrations. If the URL points to the wrong instance, changing the workflow on the intended instance will not fix the request.</p>\n<figure class=\"article-inline-figure\"><img src=\"{{BASE}}assets/images/n8n-webhooks-cover.jpg\" alt=\"The n8n Webhook node settings show the production URL for an active workflow.\" width=\"1200\" height=\"675\" loading=\"lazy\"><figcaption>The n8n Webhook node settings show the production URL for an active workflow.</figcaption></figure>\n<h2 id=\"match-the-method-path-query-and-slash\">Match the method, path, query, and slash</h2>\n<p>The request must match the Webhook node’s method, path, URL family, slash, and required query details. Compare those values before changing the node. A browser address bar sends GET, so it cannot test a POST webhook.</p>\n<ol><li>Read the node’s <strong>HTTP Method</strong> and use that method.</li><li>Copy the node’s <strong>Path</strong>. Compare spelling, capitalization where relevant, hyphens, underscores, and path parameters.</li><li>Confirm that /webhook/ or /webhook-test/ matches the URL family selected earlier.</li><li>Compare the trailing slash exactly. Inspect response headers because a proxy redirect can alter the route or request method.</li><li>Confirm that required query details remain after the path. Check that a proxy did not remove or rewrite them.</li></ol>\n<p>Use fictional data. Leave out authorization headers, cookies, tokens, and webhook secrets. This checks the route without exposing credentials:</p>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux or macOS shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">curl -i -X POST &#x27;https://example.invalid/webhook/order-created?check=1&#x27; -H &#x27;Content-Type: application/json&#x27; --data &#x27;{&quot;probe&quot;:&quot;n8n-webhook-check&quot;}&#x27;</code></pre></div>\n<p>Replace the example host and path with the URL copied from the Webhook node. Useful evidence includes the registration 404 no longer appearing and a new n8n execution. The exact success status and response body depend on the node’s response settings and installed n8n version.</p>\n<p>If this controlled request still fails, test the internal n8n address separately from the machine or container network where n8n runs. Keep the original public request details. Then compare the public and internal routes without changing both sides at once.</p>\n<figure class=\"article-inline-figure\"><img src=\"{{BASE}}assets/images/n8n-webhooks-cover.jpg\" alt=\"An n8n Webhook node configuration displays its HTTP method and path.\" width=\"1200\" height=\"675\" loading=\"lazy\"><figcaption>An n8n Webhook node configuration displays its HTTP method and path.</figcaption></figure>\n<h2 id=\"check-the-proxy-tunnel-container-and-instance\">Check the proxy, tunnel, container, and instance</h2>\n<p>When the node and request match, inspect the deployment path. A reverse proxy can serve the n8n interface correctly while sending webhook requests to the wrong route or instance.</p>\n<p>For Nginx, Traefik, Cloudflare Tunnel, or another proxy, check that /webhook/ and /webhook-test/ reach n8n without path stripping or rewriting. Check the forwarded host and protocol values too. For Docker, verify the published port and container network. Identify which service receives the public request. For a tunnel, confirm that it targets the intended n8n instance.</p>\n<p>Environment-variable names and deployment requirements can differ between n8n versions and setups. Before changing WEBHOOK_URL, N8N_WEBHOOK_URL, or related settings, compare the current values with the official n8n documentation for the installed version. Record the existing configuration first. Restart only when the documented change requires it and the interruption is acceptable.</p>\n<p>With multiple n8n processes behind a proxy or load balancer, compare the proxy access log and n8n process log. Also compare the request host, route, and instance identifier where available. A request can reach an instance with different workflow state, which can look like a URL problem.</p>\n<h2 id=\"refresh-registration-without-rebuilding-the-workflow\">Refresh registration without rebuilding the workflow</h2>\n<p>Refresh the workflow state instead of rebuilding it. A changed webhook path or method makes old callers stale. Duplicate paths can also make ownership unclear, so search the workflows for the same path and method first.</p>\n<ol><li>Save the current Webhook node path, method, workflow state, public URL, proxy route, and deployment configuration. This lets you roll back.</li><li>If the node path or method changed, update the caller to the current value or restore the previous node value. Do not change both without recording the original configuration.</li><li>Re-save the workflow, then publish or activate it with the controls shown by your installed n8n version. For a test request, start the test listener immediately before sending it.</li><li>If n8n restarted, wait for startup to finish before testing. Registrations may not be ready during startup.</li><li>Send one controlled request and check for a new execution.</li></ol>\n<p>If you used a CLI publishing command, follow the command and restart instruction shown by the installed version’s CLI help or current n8n documentation. Do not copy a version-specific command from an older article. A restart can interrupt other workflows, so record the current state and use an appropriate maintenance window.</p>\n<p>Do not delete webhook nodes, clear the database, or rebuild the workflow for a registration mismatch. If the route still fails after the state refresh, return to the public-versus-internal route comparison. Avoid making several infrastructure changes at once.</p>\n<h2 id=\"verify-the-fix-and-know-when-to-escalate\">Verify the fix and know when to escalate</h2>\n<p>Confirm the fix with one controlled request and a matching n8n execution. Use fictional or non-sensitive data through curl, Postman, or an equivalent client. Keep the method and URL copied from the Webhook node.</p>\n<ol><li>Record the status, response body, and any redirect. Confirm that the original registration 404 is gone and that a redirect did not change the request method.</li><li>Open n8n’s <strong>Executions</strong> view and find the matching run. Production calls may appear there rather than on the editor canvas.</li><li>Confirm that the Webhook node received the expected method, path, query values, and body.</li><li>Compare only the matching timestamp, host, route, and instance in proxy and n8n logs. Redact authorization headers, cookies, webhook secrets, tokens, and personal data before sharing logs.</li></ol>\n<p>If an execution exists but a later node returns 404, webhook registration works. The later response is an application-level error. Stop changing webhook or proxy settings and troubleshoot that node separately.</p>\n<p>Escalate only after the copied URL and method match, the workflow is published or active, and the internal route works. Also require a reproducible public request that still reaches the wrong instance or returns the registration 404. Include the installed n8n version, deployment type, proxy or tunnel, redacted request details, relevant logs, and execution evidence.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>First identify whether the request uses the test or production URL. Then match its method and path, and refresh registration by listening, publishing, or activating the workflow. Investigate proxy, container, or multi-instance routing only afterward. The controlled request confirms the fix when it creates the expected execution.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"why-does-the-test-webhook-work-while-the-production-url-returns-404\">Why does the test webhook work while the production URL returns 404?</h3>\n<p>The two URLs use different paths and registration conditions. <code>/webhook-test/</code> needs an active test listener, while <code>/webhook/</code> needs a published or active workflow. Compare the copied URLs. For a manual test, start the listener immediately before the request; for production, publish or activate the workflow before calling the URL.</p>\n<h3 id=\"can-a-trailing-slash-or-redirect-cause-this-404\">Can a trailing slash or redirect cause this 404?</h3>\n<p>Yes. A trailing slash can change the route that reaches n8n, and a redirect can also change the request method. Compare the URL character by character. Inspect response headers and configure the proxy to forward the webhook path without unexpected rewriting.</p>\n<h3 id=\"how-can-i-test-the-webhook-without-exposing-credentials\">How can I test the webhook without exposing credentials?</h3>\n<p>Use fictional data and omit authorization headers, cookies, tokens, and webhook secrets. Run the request with <code>curl -i</code> or an equivalent client. Redact logs and responses before sharing them. Confirm the matching execution in n8n instead of relying only on a successful proxy response.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://workflowrunbooks.com/runbooks/n8n-webhook-not-registered\" target=\"_blank\" rel=\"noopener noreferrer\">n8n Webhook Not Registered (404): Six Causes and Fixes</a> (workflowrunbooks.com)</li><li><a href=\"https://www.purist.online/pages/blog/n8n-webhook-not-registered\" target=\"_blank\" rel=\"noopener noreferrer\">n8n &quot;The requested webhook is not registered&quot;: Fix | PURIST</a> (purist.online)</li><li><a href=\"https://www.rakibulinux.com/blogs/n8n-webhook-not-working-fix\" target=\"_blank\" rel=\"noopener noreferrer\">Fix n8n Webhook Not Registered (404) and Localhost URLs</a> (rakibulinux.com)</li><li><a href=\"https://operantsolo.com/n8n-webhook-404-not-registered\" target=\"_blank\" rel=\"noopener noreferrer\">n8n Webhook 404: Fix &quot;The requested webhook is not registered&quot;</a> (operantsolo.com)</li></ul>",
    "popularRank": 5
  },
  {
    "id": "art-06",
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
    "date": "2026-11-30",
    "displayDate": "Nov 30, 2026",
    "readingTime": "9 min read",
    "wordCount": 1844,
    "image": "assets/images/n8n-webhooks-cover.jpg",
    "imageAlt": "Developer workstation analyzing Cloudflare 524 webhook timeout request flows",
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
    "contentHtml": "<p class=\"article-lead\">A Cloudflare 524 means Cloudflare reached the origin but received no HTTP response within its allowed wait. An n8n webhook may keep running after Cloudflare closes the connection. Trace the request through Cloudflare, the reverse proxy, n8n, and the workflow before changing any timeout.</p>\n<h2 id=\"what-you-observe\">What you observe</h2>\n<p>A Cloudflare 524 usually means the production webhook did not answer the caller in time. n8n may have accepted the request and may still be running the workflow. Check the execution record before deciding that n8n failed.</p>\n<p>A long-running n8n Cloud webhook has reportedly ended with a 524 or 504 after about 100 seconds. In that deployment, Cloudflare enforced the connection limit. Treat that duration as specific to the deployment, not as a universal Cloudflare or n8n limit. Check the current limits for your Cloudflare plan, n8n hosting arrangement, and reverse proxy in their official documentation.</p>\n<p>A 524 alone does not prove that n8n failed. Cloudflare may close the connection while n8n continues processing. The execution might finish later. The sender may then retry, which can create duplicate records, messages, payments, or notifications.</p>\n<h2 id=\"before-you-start\">Before you start</h2>\n<p>Start with a harmless test payload or workflow. Record the exact URL, method, request body, response mode, and a correlation or request identifier when the sender supports one. These details let you compare the request across Cloudflare, the proxy, n8n, and downstream services.</p>\n<p>Do not expose an n8n origin publicly just to bypass Cloudflare. A direct-origin test can change TLS, routing, authentication, rate limits, and access controls. Use an existing safe, authenticated origin or internal route when your deployment provides one. Confirm that it reaches the same intended n8n instance.</p>\n<p>Preserve relevant n8n execution data, reverse-proxy logs, server logs, downstream-service events, and Cloudflare request information before changing settings. If execution data is disabled, redacted, or expired, reproduce the issue with a harmless correlation ID. Use only the logging level allowed by your privacy and retention policies.</p>\n<h2 id=\"trace-the-request-before-changing-a-timeout\">Trace the request before changing a timeout</h2>\n<p>Start with the smallest reversible test. Compare the production URL through Cloudflare with a minimal webhook that responds immediately. If a safe route exists, compare the same request with a direct-origin route.</p>\n<ol><li>Send a harmless request to the production webhook through Cloudflare. Save the request timestamp.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">curl -i --max-time 30 -X POST &#x27;https://example.com/webhook/test&#x27; -H &#x27;Content-Type: application/json&#x27; --data &#x27;{&quot;probe&quot;:&quot;524-test&quot;}&#x27;</code></pre></div>\n<ol start=\"2\"><li>Check whether the minimal Webhook-node workflow responds promptly through the same Cloudflare URL. If it does, add the real nodes back gradually. If it does not, focus on DNS, routing, TLS, authentication, proxy rules, n8n availability, and the deployment before investigating business logic.</li><li>If your deployment provides a safe direct-origin or internal route, send the same method and payload there. Do not create a new public bypass for this test.</li></ol>\n<div class=\"code-block\"><div class=\"code-block__header\"><span class=\"code-block__title\">Linux shell</span><button class=\"code-block__copy\" type=\"button\">Copy</button></div><pre><code class=\"language-bash\">curl -i --max-time 30 -X POST &#x27;https://origin.example.net/webhook/test&#x27; -H &#x27;Content-Type: application/json&#x27; --data &#x27;{&quot;probe&quot;:&quot;524-test&quot;}&#x27;</code></pre></div>\n<ol start=\"4\"><li>Compare the responses and timestamps. If the direct request responds but the Cloudflare request times out, inspect Cloudflare or the proxy path. If both requests hang, inspect n8n and the workflow. The comparison matters only when both requests reach the same intended n8n instance, path, container, ingress rule, authentication policy, and payload.</li></ol>\n<h2 id=\"use-timestamps-and-logs-to-locate-the-stalled-layer\">Use timestamps and logs to locate the stalled layer</h2>\n<p>Use one timeline to find the stalled layer. Compare the client request, Cloudflare information, proxy access log, n8n execution times, and downstream events. The last layer with matching evidence usually shows where to continue.</p>\n<ul><li><strong>Cloudflare analytics or request logs:</strong> Confirm that the request reached the zone. Compare its status, method, path, and timestamp. Check whether the issue is isolated or widespread. Available fields and retention depend on your Cloudflare plan. Verify them in the current Cloudflare documentation.</li><li><strong>Nginx, Traefik, or ingress logs:</strong> Look for an upstream connection, response time, status code, connection reset, or timeout. If the request is absent, it may have stopped before the proxy.</li><li><strong>n8n execution data:</strong> Find an execution that started at the same time. A started execution with later node activity shows that n8n received the request. If it succeeds after the caller sees 524, the client-facing connection likely timed out while the workflow continued.</li><li><strong>Workflow and downstream logs:</strong> Find the last completed node. Slow HTTP calls, database waits, large binary handling, polling loops, rate limits, and external services can delay the response. Confirm the cause with timestamps.</li></ul>\n<p>Use the results to choose the next layer:</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Evidence</th><th>Most likely area to inspect next</th></tr></thead><tbody><tr><td>No Cloudflare or proxy entry</td><td>DNS, TLS, routing, access, or an earlier network layer</td></tr><tr><td>Proxy entry with no upstream response</td><td>n8n, the proxy-to-n8n path, or an overloaded origin</td></tr><tr><td>n8n execution starts and continues after 524</td><td>Workflow duration and synchronous request design</td></tr><tr><td>Minimal webhook works but the real workflow does not</td><td>A workflow node or downstream service</td></tr></tbody></table></div>\n<p>These directions are not proof. Confirm each branch with the matching log or execution record.</p>\n<h2 id=\"choose-the-response-mode-and-workflow-shape\">Choose the response mode and workflow shape</h2>\n<p>Choose synchronous processing only when the caller needs an immediate result and the workflow fits every deadline. Use immediate acknowledgement with asynchronous processing for long API calls, polling, file operations, or human approval. This keeps the original connection short and moves longer work out of the request path.</p>\n<p>For a synchronous webhook:</p>\n<ol><li>Put validation and authentication near the start of the workflow.</li><li>Remove unnecessary API calls, polling, file processing, and human waits from the request path.</li><li>Set the Webhook node’s response behavior to match the workflow design. n8n versions and node options differ, so confirm the labels in your installed version.</li><li>Use immediate response mode only when the required response does not depend on later work. For a verification callback, return the supplied challenge after validating the request. A minimal n8n Cloud example did this but still timed out. That suggests the issue can occur before or around the webhook endpoint, rather than in later workflow nodes.</li><li>Test through the real Cloudflare URL and inspect the execution record. You want a prompt HTTP response and an execution that finishes within the caller’s timeout.</li></ol>\n<p>For long-running work, use an asynchronous pattern:</p>\n<ol><li>Validate and authenticate the request.</li><li>Create a durable job or idempotency record before acknowledging acceptance.</li><li>Return an acknowledgement with a job identifier. The status code and response body must match the caller’s contract.</li><li>Let a queue or worker perform API calls, polling, file operations, and notifications. Redis, PostgreSQL, or a queue supported by your deployment may provide job state. The n8n queue-mode and worker setup must match your current n8n version and hosting model.</li><li>Provide a status endpoint, callback, or later delivery mechanism when the caller needs the final result.</li></ol>\n<p>Persist the job before telling the caller it was accepted. If the process acknowledges the request and crashes before saving the job, the caller receives a false success. Keeping the original connection open is not a substitute for durable job state.</p>\n<figure class=\"article-inline-figure\"><img src=\"{{BASE}}assets/images/n8n-workflows-editor-cover.jpg\" alt=\"An n8n webhook workflow displays an immediate response step on a monitor.\" width=\"1200\" height=\"675\" loading=\"lazy\"><figcaption>An n8n webhook workflow displays an immediate response step on a monitor.</figcaption></figure>\n<h2 id=\"decide-whether-a-timeout-change-is-appropriate\">Decide whether a timeout change is appropriate</h2>\n<p>Change a timeout only after you confirm that the workflow is bounded and the request reaches a healthy origin. The caller must also be able to wait safely. Every layer must support the chosen duration, or the change will not solve the problem.</p>\n<p>A self-hosted operator may control Nginx, Traefik, an ingress controller, and Cloudflare settings. Check the current official documentation for each component. Available controls, plan limits, and n8n Cloud controls vary. Raising a proxy timeout cannot make a slow downstream service faster. It also does nothing if Cloudflare closes the connection earlier. Longer connections consume resources and can make retries more expensive.</p>\n<p>If the workflow is long, unbounded, or prone to retries, stop extending the request timeout. Move the work out of the webhook path instead.</p>\n<h2 id=\"prevent-retries-from-creating-duplicate-work\">Prevent retries from creating duplicate work</h2>\n<p>Assume that a webhook delivery can be retried unless the sender explicitly guarantees otherwise. After a 524, the sender cannot reliably know whether n8n completed the work. Use a stable event or idempotency key and durable state to prevent duplicate jobs and side effects.</p>\n<ol><li>Validate the request and identify its event or idempotency key.</li><li>Atomically create a received or processing record if that key does not already exist.</li><li>If the key has a completed result, return or reuse that result.</li><li>If it is still processing, do not start a second job.</li><li>If it is marked failed, retry only under an explicit policy.</li><li>Mark completion after the important side effect succeeds. Record enough status to investigate failures.</li></ol>\n<p>Use a sender-supplied idempotency key when possible. If none exists, derive a stable event identifier from trusted event data. Do not generate a new random value for each retry. Store the key with a unique constraint in durable storage, such as PostgreSQL, before performing non-repeatable work.</p>\n<p>Do not rely on an n8n execution ID alone unless it stays stable across sender retries. Separate deliveries can receive separate executions. The exact transaction and lock behavior depends on the database and workflow design.</p>\n<h2 id=\"verify-the-fix\">Verify the fix</h2>\n<p>Verify the change through the real Cloudflare URL. Run the harmless test first, then test the real workflow with a controlled payload. Confirm both the timing and the execution result before declaring the issue fixed.</p>\n<ul><li>The minimal webhook returns promptly through Cloudflare.</li><li>The direct-origin comparison, when safely available, reaches the same instance and behaves consistently.</li><li>Cloudflare, proxy, and n8n records contain matching timestamps and the same correlation ID.</li><li>The real workflow finishes before the caller and proxy deadlines, or the caller receives a durable asynchronous acknowledgement instead.</li><li>Repeating the same event does not create a second job or repeat a non-repeatable side effect.</li><li>The final result is available through the agreed status, callback, or delivery mechanism without keeping the original connection open.</li></ul>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Start with the minimal webhook and compare timestamps across Cloudflare, the proxy, n8n, and the last workflow node. Change a timeout only for bounded synchronous work. Otherwise, acknowledge after durable job creation, process asynchronously, and make retries idempotent.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"can-n8n-finish-a-webhook-after-the-caller-receives-cloudflare-524\">Can n8n finish a webhook after the caller receives Cloudflare 524?</h3>\n<p>Yes. n8n can continue and finish if it accepted the request before Cloudflare closed the connection. Check the n8n execution record and downstream logs. A retry can then duplicate the work, so use durable state and idempotency controls.</p>\n<h3 id=\"should-i-increase-the-cloudflare-timeout-for-an-n8n-webhook\">Should I increase the Cloudflare timeout for an n8n webhook?</h3>\n<p>Only if the workflow is bounded, the caller can wait safely, and every layer supports the required deadline. A higher setting will not repair a stalled origin or slow downstream service. For long jobs, acknowledge durably and process them asynchronously.</p>\n<h3 id=\"how-can-i-test-an-n8n-webhook-without-cloudflare\">How can I test an n8n webhook without Cloudflare?</h3>\n<p>Use a safe direct-origin or internal route provided by your deployment. Send the same harmless request there and compare its status and timing with the Cloudflare URL. Do not expose an origin publicly just to bypass the proxy. The test can change TLS, routing, authentication, and access controls.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://community.n8n.io/t/webhook-cut-off-after-100-s-on-n8n-cloud-cloudflare-timeout-what-s-the-fix/171701?tl=es\" target=\"_blank\" rel=\"noopener noreferrer\">Webhook cut off after 100 s on n8n Cloud (Cloudflare timeout) — what’s the fix? - Questions - n8n Community</a> (community.n8n.io)</li><li><a href=\"https://community.n8n.io/t/webhook-production-url-returns-timeout-cloudflare-524-unable-to-validate-meta-webhook/290428?tl=zh_TW\" target=\"_blank\" rel=\"noopener noreferrer\">Webhook Production URL returns timeout (Cloudflare 524) – unable to validate Meta webhook - Questions - n8n Community</a> (community.n8n.io)</li></ul>"
  },
  {
    "id": "art-07",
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
    "date": "2026-11-28",
    "displayDate": "Nov 28, 2026",
    "readingTime": "9 min read",
    "wordCount": 1863,
    "image": "assets/images/n8n-security-auth-cover.jpg",
    "imageAlt": "Frosted glass prisms and navy shields representing encrypted n8n credential storage",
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
    "id": "art-08",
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
    "date": "2026-11-26",
    "displayDate": "Nov 26, 2026",
    "readingTime": "8 min read",
    "wordCount": 1817,
    "image": "assets/images/n8n-security-auth-cover.jpg",
    "imageAlt": "Cryptographic glass blocks illustrating Google OAuth token lifecycle and consent setup",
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
    "id": "art-09",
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
    "date": "2026-11-24",
    "displayDate": "Nov 24, 2026",
    "readingTime": "9 min read",
    "wordCount": 1927,
    "image": "assets/images/n8n-workflows-editor-cover.jpg",
    "imageAlt": "Minimalist laptop setup inspecting duplicate webhook executions and idempotency keys",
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
    "contentHtml": "<p class=\"article-lead\">An n8n webhook that seems to trigger twice can involve two HTTP requests, two n8n executions, or one execution that repeats a side effect. Compare requests, execution IDs, payloads, headers, timestamps, and logs before changing anything. Then fix the source and add an idempotency check before any irreversible action.</p>\n<h2 id=\"what-you-are-seeing\">What you are seeing</h2>\n<p>First, determine whether the duplicate involves requests, executions, or actions. One business event can produce two visible executions, two emails or records, or two actions inside one execution. These cases differ, so each needs a different fix.</p>\n<p>A browser can submit twice after a refresh, double-click, repeated form submission, or client-side code that calls the submit handler twice. An OPTIONS request is usually a CORS preflight, not another business event. Compare its method and payload with the POST request before counting it as a duplicate. A sender may also retry when the first response is slow or unsuccessful, while the original n8n execution continues.</p>\n<p>Before changing the workflow, check one controlled event. Count n8n executions, then count downstream actions separately. Two executions with different execution IDs mean two deliveries reached n8n, or infrastructure exposed the request twice. One execution with multiple items may come from a split, loop, merge, or branch. One execution with one incoming item but duplicate emails or records usually means a later node ran twice, branch or merge logic is wrong, or a downstream retry occurred.</p>\n<h2 id=\"before-you-start\">Before you start</h2>\n<p>First, stop tests that could create real effects. Pause production tests that might send another email, charge a customer, create a booking, or write another record. Use a test destination or diagnostic table until you understand the duplicate path.</p>\n<p>Save the current workflow and relevant endpoint or proxy settings. This lets you roll back a change. Redact secrets from screenshots and logs. If both test and production endpoints might be configured, identify them before sending another request.</p>\n<p>The Webhook node’s response options and interface depend on your n8n version and deployment. Check the current official n8n documentation for your installation before changing response mode, status codes, queue behavior, or proxy settings.</p>\n<h2 id=\"correlate-the-request-execution-and-side-effect\">Correlate the request, execution, and side effect</h2>\n<p>Start by linking one request to one execution and one downstream action. Open the workflow’s Executions view and compare suspicious runs. Record each execution ID, start time, status, item count, and data visible at the Webhook node. Don’t rely on the editor alone; headers, raw payloads, and timestamps help more.</p>\n<p>Use this order:</p>\n<ol><li>Choose one business event and count its n8n executions.</li><li>Compare the execution IDs, start times, and incoming item counts.</li><li>Compare the raw payload, event ID, idempotency key, HTTP method, and relevant request headers.</li><li>Check the sender’s delivery or request log for the same time window.</li><li>Check the reverse-proxy or gateway access log, if one is in the request path.</li><li>Count downstream actions separately and inspect the provider’s request log.</li></ol>\n<p>For each request, retain the timestamp with timezone, HTTP method, path, response status, response time, request ID, event ID, relevant headers, and a redacted payload. A gateway may add its own request ID. That does not show how many requests the original sender made, so compare every available log.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Evidence</th><th>Likely direction</th><th>Next check</th></tr></thead><tbody><tr><td>Two requests with different event or request IDs</td><td>Sender, browser, or client behavior</td><td>Inspect delivery logs and submit behavior</td></tr><tr><td>Same event ID at close times, with a slow first response</td><td>Upstream retry</td><td>Check the sender’s response window and response log</td></tr><tr><td>OPTIONS followed by one POST</td><td>Preflight plus one business request</td><td>Compare methods and process only the business request</td></tr><tr><td>Test and Production URLs both receive traffic</td><td>Two configured endpoint paths</td><td>Check the caller and Webhook node URLs</td></tr><tr><td>One request in sender and proxy logs, two n8n executions</td><td>Infrastructure, registration, platform, or deployment issue</td><td>Preserve logs and check current n8n support guidance</td></tr><tr><td>One execution and two actions</td><td>Workflow logic or downstream retry</td><td>Inspect branches, loops, merges, and provider logs</td></tr></tbody></table></div>\n<p>Two n8n executions alone don’t prove an n8n bug. If the sender and proxy each show one request but n8n shows two executions milliseconds apart, stop editing the workflow repeatedly. Preserve the evidence. Similar cases have been reported as possible load-balancer or webhook-registration problems. Check current n8n service information and deployment-specific support channels before applying that explanation to your instance.</p>\n<h2 id=\"check-the-test-and-production-webhook-urls\">Check the Test and Production webhook URLs</h2>\n<p>First, confirm which endpoint received the event. Check the caller configuration, browser network log, proxy access log, and n8n executions for both paths. The Test URL is for listening while you test. The Production URL is for an active workflow. Labels and exact behavior can vary by n8n version and deployment, so verify the current official documentation for your installation.</p>\n<p>If the same event reached both paths, n8n didn’t duplicate one request. Two configured endpoints received traffic. Keep only the intended URL in the caller. Stop the test listener when testing ends. Send one controlled event to Production only after the workflow is ready.</p>\n<p>If every log shows one URL but n8n creates two executions, return to the request, proxy, deployment, and platform evidence. Don’t add a delay.</p>\n<figure class=\"article-inline-figure\"><img src=\"{{BASE}}assets/images/n8n-webhooks-cover.jpg\" alt=\"An n8n webhook screen shows separate test and production URLs.\" width=\"1200\" height=\"675\" loading=\"lazy\"><figcaption>An n8n webhook screen shows separate test and production URLs.</figcaption></figure>\n<h2 id=\"fix-the-source-then-protect-the-side-effect\">Fix the source, then protect the side effect</h2>\n<p>Fix the cause shown by the evidence, then protect the action. Make the smallest reversible change. A delay changes timing but doesn’t deduplicate requests. Concurrent executions can still create the same record or send the same message.</p>\n<ol><li>If the sender retried, make the receiver acknowledge within the sender’s documented response window. Check the sender’s current retry rules instead of assuming providers behave alike. Keep processing behind an idempotency check.</li><li>If a browser or form submitted twice, prevent repeat submission while the request is pending and make the server-side event key unique. Disabling a button alone isn’t enough because the server must still reject the same event.</li><li>If both webhook URLs were configured, remove the unintended URL from the caller and test one endpoint at a time.</li><li>If a proxy or gateway is involved, compare its route, retry, and timeout settings with the sender’s request log. Change one setting at a time and keep the previous configuration for rollback.</li><li>If one execution performs the action twice, inspect loops, branches, merges, retries, and child-workflow calls. Add temporary diagnostic data before the action node. Remove or reduce that logging after you know the cause.</li></ol>\n<p>Put the idempotency gate before the irreversible action. Use a stable event identifier, such as the provider’s event ID. Store it in a database table with a uniqueness constraint, or another durable store suited to the deployment. Claim the key atomically when the event arrives. If it already exists, return success and stop before creating the record, charging the customer, booking the slot, or sending the notification. This makes repeated delivery harmless.</p>\n<p>A payload hash can help when the provider supplies no event ID. It is weaker when two legitimate events can have identical payloads. Prefer a documented event identifier. Include the event type or account scope when the same ID could occur in more than one context. A Google Sheet may suit a small, low-risk build. A transactional database is better for concurrent production requests because the claim must be atomic.</p>\n<h2 id=\"acknowledge-quickly-without-losing-the-event\">Acknowledge quickly without losing the event</h2>\n<p>Acknowledge quickly, but don’t rely on acknowledgement alone. For an important event, validate enough to identify it, record or enqueue it durably, acknowledge the request, and process it behind the idempotency gate. This reduces avoidable retries while keeping the event recoverable.</p>\n<p>The exact n8n response setup depends on the Webhook node, the Respond to Webhook node, your n8n version, and whether a queue or external worker is in front of the workflow. Check the current documentation for your deployment before changing it. The practical requirement is a quick intended response and a recoverable event before you claim successful receipt.</p>\n<p>Don’t return success before durable storage if losing the event would be unacceptable. Also avoid keeping the HTTP request open while a payment API, email provider, or other slow service works. The sender may retry while the original execution continues.</p>\n<p>Design acknowledgement and idempotency state together. If you acknowledge first and crash before storing the event, it can be lost. If you mark it processed before the action and crash during that action, a retry can be suppressed even though the action failed. For high-value actions, use durable states such as received, processing, and completed, with a recovery policy for interrupted work. Database and provider documentation for your stack should define the transaction and recovery details.</p>\n<h2 id=\"test-the-fix-without-causing-another-duplicate\">Test the fix without causing another duplicate</h2>\n<p>Test with a harmless action before restoring real effects. The expected result is one incoming request, one n8n execution, one idempotency record, and one controlled output. Replaying the same event shouldn’t create another action. A new event ID should process once, so you can distinguish deduplication from rejecting every event.</p>\n<ol><li>Disable or replace real email, payment, booking, ticket, and record-creation nodes with a test destination or diagnostic table.</li><li>Save the current workflow and endpoint or proxy configuration so you can roll back.</li><li>Create one synthetic payload with a clearly marked event ID such as diagnostic-event-001. Don’t reuse a production event ID unless the provider specifically supports safe replay.</li><li>Send it once to the intended Test URL or Production URL, not both. Capture the sender log, proxy log, webhook response, and n8n execution ID.</li><li>Confirm that the response arrives within the sender’s documented window and that the event is durably recorded.</li><li>Replay the exact same payload and headers once. Confirm that a second delivery doesn’t create another action.</li><li>Send a new event ID and confirm that it is processed once. This distinguishes deduplication from rejecting every event.</li><li>Restore the real downstream nodes only after both checks pass. Monitor request counts, execution counts, idempotency conflicts, response times, and downstream results.</li></ol>\n<p>If one test request still creates two executions, stop production testing. Compare sender, proxy, and n8n counts again. If the counts are correct but the action is still doubled, trace the node path and the provider’s request log. Keep the test destination in place until both duplicate-delivery and duplicate-action cases are explained.</p>\n<h2 id=\"conclusion\">Conclusion</h2>\n<p>Start with the logs, not a delay. Identify whether the sender, URL, infrastructure, n8n execution, or workflow path produced the duplicate. Then make the smallest reversible fix and keep an atomic idempotency check before every irreversible action.</p>\n<h2 id=\"frequently-asked-questions\">Frequently Asked Questions</h2>\n<h3 id=\"can-a-slow-n8n-webhook-response-cause-the-sender-to-send-the-request-twice\">Can a slow n8n webhook response cause the sender to send the request twice?</h3>\n<p>Yes. A sender may retry when acknowledgement is slow or unsuccessful, even while the first n8n execution continues. Check the provider’s current retry rules and response logs. Then acknowledge after durable receipt and use the event ID to prevent repeated processing.</p>\n<h3 id=\"should-i-add-a-delay-node-to-stop-an-n8n-webhook-duplicate\">Should I add a delay node to stop an n8n webhook duplicate?</h3>\n<p>No. A delay changes timing but doesn’t deduplicate. Two requests can still pass through, and concurrent executions can race before either finishes. Store a stable idempotency key with an atomic uniqueness check before the irreversible action. Then investigate the sender, URL, proxy, or workflow path.</p>\n<h3 id=\"how-do-i-know-whether-test-and-production-webhook-urls-caused-the-duplicate\">How do I know whether Test and Production webhook URLs caused the duplicate?</h3>\n<p>Check the caller configuration, browser network log, proxy access log, and n8n executions for both paths. If one event reached both URLs, two configured endpoints received traffic. Keep only the intended URL, then repeat a controlled test.</p>\n<h2 id=\"sources\">Sources</h2>\n<ul><li><a href=\"https://www.linkedin.com/posts/usman-abbas-automation-developer_n8n-automation-workflowautomation-activity-7508862014342230017-P0iO\" target=\"_blank\" rel=\"noopener noreferrer\">Preventing Duplicate Webhook Firing in n8n Workflows | Usman Abbas posted on the topic | LinkedIn</a> (linkedin.com)</li><li><a href=\"https://community.n8n.io/t/webhook-receiving-duplicate-executions-doubling-execution-count/197126\" target=\"_blank\" rel=\"noopener noreferrer\">Webhook receiving duplicate executions, doubling execution count - Questions - n8n Community</a> (community.n8n.io)</li><li><a href=\"https://metaflowkit.com/n8n-webhook-fires-twice\" target=\"_blank\" rel=\"noopener noreferrer\">Why Your n8n Webhook Fires Twice and How to Stop It</a> (metaflowkit.com)</li></ul>"
  },
  {
    "id": "art-10",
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
    "image": "assets/images/n8n-runtime-memory-cover.jpg",
    "imageAlt": "Containerized networking blocks representing ECONNREFUSED vs TCP timeout diagnostics",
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
    "id": "art-11",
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
    "image": "assets/images/paperless-ngx-consumer-cover.jpg",
    "imageAlt": "Sheet-fed archival document scanner and paper folders beside workstation for Paperless-ngx",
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
    "id": "art-12",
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
    "image": "assets/images/coolify-infrastructure-cover.jpg",
    "imageAlt": "Clean server rack corridor representing Coolify VPS build resource diagnostics",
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
          '<img src="' + escapeHtml(imgSrc) + '" alt="' + escapeHtml(article.imageAlt || article.title) + '" width="1200" height="675" loading="lazy">' +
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
