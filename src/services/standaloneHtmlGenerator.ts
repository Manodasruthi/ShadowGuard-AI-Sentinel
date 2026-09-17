/**
 * Generates a 100% self-contained single-file HTML (HTML + CSS + Vanilla JS)
 * that runs in any browser with zero dependencies, simulating the CY002 Guard
 * with a clean, clear light beige aesthetic.
 */
export function generateStandaloneHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CY002 - Endpoint Data Exfiltration Guard for Shadow AI</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-beige: #FAF7F2;
      --bg-card: #FFFFFF;
      --bg-sub: #F5F1EB;
      --bg-sub2: #F0EAE1;
      --panel-border: #E5DFD5;
      --panel-border-darker: #DDD5C9;
      --accent-green: #15803D;
      --accent-green-bg: #DCFCE7;
      --accent-green-border: #86EFAC;
      --accent-red: #B91C1C;
      --accent-red-bg: #FEE2E2;
      --accent-red-border: #FCA5A5;
      --accent-amber: #B45309;
      --accent-amber-bg: #FEF3C7;
      --accent-amber-border: #FCD34D;
      --text-main: #2D2A26;
      --text-muted: #78716C;
      --text-dim: #A8A29E;
      --font-sans: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      --font-mono: "Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, monospace;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: var(--bg-beige);
      color: var(--text-main);
      font-family: var(--font-sans);
      height: 100vh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
    }
    /* Top Header */
    header {
      background: var(--bg-sub);
      border-bottom: 1px solid var(--panel-border);
      padding: 12px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
    }
    .brand { display: flex; align-items: center; gap: 10px; font-weight: 700; color: var(--text-main); font-size: 15px; }
    .badge-active {
      background: var(--accent-green-bg);
      border: 1px solid var(--accent-green-border);
      color: var(--accent-green);
      padding: 3px 10px;
      border-radius: 9999px;
      font-size: 11px;
      font-weight: 600;
    }
    .header-stats { display: flex; gap: 16px; color: var(--text-muted); font-size: 12px; }
    .header-stats span strong { color: var(--text-main); }

    /* Pipeline Banner */
    .pipeline-bar {
      background: var(--bg-beige);
      border-bottom: 1px solid var(--panel-border);
      padding: 8px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      color: var(--text-muted);
    }
    .pipeline-nodes { display: flex; align-items: center; gap: 8px; }
    .node {
      background: #fff;
      border: 1px solid var(--panel-border);
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 11px;
      font-weight: 500;
      color: var(--text-main);
    }
    .arrow { color: var(--text-dim); }

    /* Split Screen Container */
    .dashboard-container {
      display: flex;
      flex: 1;
      height: calc(100vh - 105px);
      overflow: hidden;
    }

    /* Left Panel: Employee Shadow AI View */
    .employee-panel {
      flex: 1;
      border-right: 1px solid var(--panel-border);
      display: flex;
      flex-direction: column;
      background: var(--bg-beige);
    }
    .panel-header {
      padding: 12px 18px;
      background: var(--bg-sub);
      border-bottom: 1px solid var(--panel-border);
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
      font-weight: 600;
    }
    .chat-history {
      flex: 1;
      overflow-y: auto;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .chat-bubble {
      max-width: 80%;
      padding: 12px 16px;
      border-radius: 12px;
      font-size: 14px;
      line-height: 1.5;
      word-break: break-word;
      box-shadow: 0 1px 2px rgba(0,0,0,0.03);
    }
    .bubble-user {
      align-self: flex-end;
      background: #2D2A26;
      color: #FFFFFF;
    }
    .bubble-bot {
      align-self: flex-start;
      background: #FFFFFF;
      color: var(--text-main);
      border: 1px solid var(--panel-border);
    }
    .redaction-tag {
      display: inline-block;
      padding: 2px 6px;
      margin: 0 3px;
      font-size: 11px;
      font-family: var(--font-mono);
      font-weight: 600;
      background: var(--accent-red-bg);
      border: 1px solid var(--accent-red-border);
      color: var(--accent-red);
      border-radius: 4px;
    }

    /* Presets Bar */
    .preset-bar {
      padding: 10px 18px;
      background: var(--bg-sub2);
      border-top: 1px solid var(--panel-border);
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
    }
    .preset-label { font-size: 11px; font-weight: 600; color: var(--text-muted); margin-right: 6px; }
    .btn-preset {
      background: #fff;
      border: 1px solid var(--panel-border-darker);
      color: var(--text-main);
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 11px;
      cursor: pointer;
      font-family: var(--font-sans);
      font-weight: 500;
      transition: all 0.15s ease;
    }
    .btn-preset:hover {
      background: #FAF7F2;
      border-color: var(--accent-green);
      color: var(--accent-green);
    }

    /* Chat Input Area */
    .chat-input-area {
      padding: 16px;
      background: var(--bg-sub);
      border-top: 1px solid var(--panel-border);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .input-box-wrapper {
      background: #fff;
      border: 1px solid var(--panel-border-darker);
      border-radius: 12px;
      padding: 10px;
      box-shadow: 0 1px 2px rgba(0,0,0,0.03);
    }
    .input-box-wrapper:focus-within {
      border-color: var(--accent-green);
      box-shadow: 0 0 0 2px rgba(21, 128, 61, 0.1);
    }
    textarea#employeeInput {
      width: 100%;
      background: transparent;
      border: none;
      color: var(--text-main);
      font-family: var(--font-sans);
      font-size: 14px;
      resize: none;
      outline: none;
      min-height: 50px;
    }
    textarea#employeeInput::placeholder { color: var(--text-dim); }
    .input-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 6px;
    }
    .btn-send {
      background: #2D2A26;
      color: #fff;
      border: none;
      padding: 6px 16px;
      border-radius: 8px;
      font-weight: 600;
      font-size: 13px;
      cursor: pointer;
      transition: background 0.15s;
    }
    .btn-send:hover { background: #1C1A18; }

    /* Right Panel: SOC Console */
    .soc-panel {
      flex: 1;
      display: flex;
      flex-direction: column;
      background: var(--bg-beige);
    }
    .metric-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      padding: 14px;
      background: var(--bg-sub);
      border-bottom: 1px solid var(--panel-border);
    }
    .metric-card {
      background: #fff;
      border: 1px solid var(--panel-border);
      padding: 10px 12px;
      border-radius: 10px;
    }
    .metric-label { font-size: 11px; color: var(--text-muted); margin-bottom: 4px; }
    .metric-value { font-size: 18px; font-weight: 700; color: var(--text-main); }

    .soc-feed {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .alert-card {
      background: #fff;
      border: 1px solid var(--panel-border);
      border-radius: 10px;
      padding: 12px 14px;
      cursor: pointer;
      transition: border-color 0.15s, box-shadow 0.15s;
    }
    .alert-card:hover {
      border-color: var(--accent-green);
      box-shadow: 0 2px 4px rgba(0,0,0,0.04);
    }
    .alert-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
    .pill {
      font-size: 10px;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 9999px;
    }
    .pill-high { background: var(--accent-red-bg); color: var(--accent-red); border: 1px solid var(--accent-red-border); }
    .pill-med { background: var(--accent-amber-bg); color: var(--accent-amber); border: 1px solid var(--accent-amber-border); }
    .pill-clean { background: var(--accent-green-bg); color: var(--accent-green); border: 1px solid var(--accent-green-border); }
    .alert-summary { font-size: 13px; color: var(--text-main); margin-bottom: 6px; }
    .alert-tags { display: flex; flex-wrap: wrap; gap: 4px; }
    .alert-tag {
      background: var(--bg-sub);
      border: 1px solid var(--panel-border);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 11px;
      color: var(--text-muted);
    }

    /* Modal for Inspection */
    .modal-overlay {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.4);
      z-index: 100;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .modal-content {
      background: var(--bg-beige);
      border: 1px solid var(--panel-border-darker);
      border-radius: 16px;
      width: 100%;
      max-width: 700px;
      max-height: 85vh;
      overflow-y: auto;
      padding: 20px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.1);
    }
    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid var(--panel-border);
      padding-bottom: 12px;
      margin-bottom: 16px;
    }
    .modal-close {
      background: none;
      border: none;
      font-size: 18px;
      cursor: pointer;
      color: var(--text-muted);
    }
    .modal-pre {
      background: #fff;
      border: 1px solid var(--panel-border);
      border-radius: 8px;
      padding: 12px;
      font-family: var(--font-mono);
      font-size: 12px;
      white-space: pre-wrap;
      margin-bottom: 12px;
      color: var(--text-main);
    }
  </style>
</head>
<body>

  <!-- Top Header -->
  <header>
    <div class="brand">
      <span>🛡️ CY002 Guard // Endpoint Protection for Shadow AI</span>
      <span class="badge-active">Guard Active</span>
    </div>
    <div class="header-stats">
      <span>Policy: <strong>Mask &amp; Allow</strong></span>
      <span>Latency: <strong>&lt; 2ms</strong></span>
      <span>Status: <strong style="color:var(--accent-green)">Protected</strong></span>
    </div>
  </header>

  <!-- Pipeline Banner -->
  <div class="pipeline-bar">
    <div class="pipeline-nodes">
      <span style="font-weight:600; color:var(--text-main);">Pipeline:</span>
      <div class="node">1. Input Intercept</div>
      <span class="arrow">&rarr;</span>
      <div class="node">2. Regex Scanner</div>
      <span class="arrow">&rarr;</span>
      <div class="node">3. Mask &amp; Allow</div>
      <span class="arrow">&rarr;</span>
      <div class="node">4. Safe AI Egress</div>
    </div>
    <span id="pipelineStatus" style="font-size:11px; color:var(--text-muted)">Ready for prompts</span>
  </div>

  <!-- Main Split Dashboard -->
  <div class="dashboard-container">
    <!-- Left: Employee View -->
    <div class="employee-panel">
      <div class="panel-header">
        <span>1. Employee AI Chat Interface</span>
        <span style="font-size:11px; color:var(--text-muted)">ChatGPT / Claude Simulator</span>
      </div>

      <div class="chat-history" id="chatHistory">
        <div class="chat-bubble bubble-bot">
          Hello! I am your AI assistant. How can I help you today? (Try pasting an AWS key, credit card, or email to see the CY002 Guard in action).
        </div>
      </div>

      <!-- Presets -->
      <div class="preset-bar">
        <span class="preset-label">Quick Test Examples:</span>
        <button class="btn-preset" onclick="setPreset('aws')">🔑 AWS Access Key</button>
        <button class="btn-preset" onclick="setPreset('cc')">💳 Credit Card</button>
        <button class="btn-preset" onclick="setPreset('pii')">📧 Customer Email &amp; Phone</button>
        <button class="btn-preset" onclick="setPreset('clean')">✅ Clean Prompt</button>
      </div>

      <!-- Chat Input Area -->
      <div class="chat-input-area">
        <div class="input-box-wrapper">
          <textarea id="employeeInput" rows="2" placeholder="Type a prompt for the AI (or paste sensitive data)..."></textarea>
          <div class="input-actions">
            <span style="font-size:11px; color:var(--text-muted)">Press Enter to send &bull; Guard scans before egress</span>
            <button class="btn-send" id="sendBtn" onclick="handleSend()">Send to AI</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Right: Centralized SOC Console -->
    <div class="soc-panel">
      <div class="panel-header">
        <span>2. Centralized Security Console (SOC)</span>
        <span style="font-size:11px; color:var(--text-muted)">Live Telemetry</span>
      </div>

      <!-- Metric Cards -->
      <div class="metric-grid">
        <div class="metric-card">
          <div class="metric-label">Prompts Checked</div>
          <div class="metric-value" id="metricTotal">0</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Threats Caught</div>
          <div class="metric-value" style="color:var(--accent-red)" id="metricThreats">0</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Tokens Masked</div>
          <div class="metric-value" style="color:var(--accent-green)" id="metricTokens">0</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Avg Speed</div>
          <div class="metric-value" id="metricSpeed">0.0 ms</div>
        </div>
      </div>

      <!-- SOC Feed -->
      <div class="soc-feed" id="socFeed">
        <div style="text-align:center; padding: 40px 20px; color:var(--text-muted); font-size:13px;">
          No security events yet.<br>Send a message on the left to see live inspection and redaction.
        </div>
      </div>
    </div>
  </div>

  <!-- Detail Modal -->
  <div class="modal-overlay" id="detailModal">
    <div class="modal-content">
      <div class="modal-header">
        <h3 id="modalTitle" style="font-size:16px; font-weight:700;">Inspection Details</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <p style="font-size:12px; color:var(--text-muted); margin-bottom:8px;"><strong>1. Original Input (Intercepted):</strong></p>
      <pre class="modal-pre" id="modalRaw"></pre>

      <p style="font-size:12px; color:var(--text-muted); margin-bottom:8px;"><strong>2. Sanitized Text Sent to AI:</strong></p>
      <pre class="modal-pre" id="modalScrubbed"></pre>

      <button class="btn-send" style="float:right" onclick="closeModal()">Close</button>
    </div>
  </div>

  <!-- Embedded Vanilla JS Engine -->
  <script>
    // Rules Engine
    const RULES = [
      { name: 'AWS Access Key', regex: /AKIA[0-9A-Z]{16}/g, tag: '[REDACTED_AWS_KEY]', threat: 'HIGH' },
      { name: 'Credit Card', regex: /\\b(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|3[47][0-9]{13})\\b/g, tag: '[REDACTED_CREDIT_CARD]', threat: 'CRITICAL' },
      { name: 'Email Address', regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}/g, tag: '[REDACTED_EMAIL]', threat: 'MEDIUM' },
      { name: 'US Phone', regex: /\\b\\d{3}[-.]?\\d{3}[-.]?\\d{4}\\b/g, tag: '[REDACTED_PHONE]', threat: 'MEDIUM' }
    ];

    let events = [];
    let promptCount = 0;
    let threatCount = 0;
    let tokenCount = 0;
    let totalLatency = 0;

    // Component 2: Inline Regex Scrubber
    function scrubPayload(rawText) {
      const startTime = performance.now();
      let scrubbedText = rawText;
      let detections = [];
      let maxThreat = 'CLEAN';

      RULES.forEach(rule => {
        const matches = rawText.match(rule.regex);
        if (matches) {
          matches.forEach(m => {
            detections.push({ ruleName: rule.name, snippet: m, tag: rule.tag });
          });
          scrubbedText = scrubbedText.replace(rule.regex, rule.tag);
          if (rule.threat === 'CRITICAL') maxThreat = 'CRITICAL';
          else if (rule.threat === 'HIGH' && maxThreat !== 'CRITICAL') maxThreat = 'HIGH';
          else if (rule.threat === 'MEDIUM' && maxThreat === 'CLEAN') maxThreat = 'MEDIUM';
        }
      });

      const latency = Math.max(1, Math.round((performance.now() - startTime) * 10) / 10);
      return { scrubbedText, detections, threatLevel: maxThreat, latency };
    }

    // Component 1: Event Interceptor on Enter or Send click
    const inputElem = document.getElementById('employeeInput');
    inputElem.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    });

    function handleSend() {
      const raw = inputElem.value.trim();
      if (!raw) return;

      // Clear input
      inputElem.value = '';

      // Update pipeline status
      const statusElem = document.getElementById('pipelineStatus');
      statusElem.textContent = 'Scanning payload...';
      statusElem.style.color = '#B45309';

      setTimeout(() => {
        // Run scrubber
        const result = scrubPayload(raw);
        statusElem.textContent = 'Protected in ' + result.latency + 'ms';
        statusElem.style.color = '#15803D';

        // Render in chat
        renderChatUser(result.scrubbedText, result.detections.length > 0);

        // Record SOC event
        recordSocAlert(raw, result);

        // Simulate AI response
        setTimeout(() => {
          renderChatBot(result.scrubbedText, result.detections);
        }, 600);
      }, 80);
    }

    function renderChatUser(text, wasSanitized) {
      const history = document.getElementById('chatHistory');
      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble bubble-user';

      let formatted = text.replace(/(\\[REDACTED_[A-Z_]+\\])/g, '<span class="redaction-tag">$1</span>');
      if (wasSanitized) {
        bubble.innerHTML = '<div style="font-size:10px; color:#FDE68A; margin-bottom:4px;">🛡️ CY002 Guard sanitized sensitive items</div>' + formatted;
      } else {
        bubble.innerHTML = formatted;
      }
      history.appendChild(bubble);
      history.scrollTop = history.scrollHeight;
    }

    function renderChatBot(scrubbedText, detections) {
      const history = document.getElementById('chatHistory');
      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble bubble-bot';

      if (detections.length > 0) {
        bubble.textContent = "I received your sanitized request. The sensitive credentials were replaced with placeholder tags by your CY002 endpoint guard, preventing any data leaks. How can I help further?";
      } else {
        bubble.textContent = "Thank you! I received your prompt safely. What else would you like to explore?";
      }

      history.appendChild(bubble);
      history.scrollTop = history.scrollHeight;
    }

    // Component 3: SOC Feed
    function recordSocAlert(raw, result) {
      promptCount++;
      if (result.threatLevel !== 'CLEAN') threatCount++;
      tokenCount += result.detections.length;
      totalLatency += result.latency;

      // Update metrics
      document.getElementById('metricTotal').textContent = promptCount;
      document.getElementById('metricThreats').textContent = threatCount;
      document.getElementById('metricTokens').textContent = tokenCount;
      document.getElementById('metricSpeed').textContent = (totalLatency / promptCount).toFixed(1) + ' ms';

      const eventId = 'EVT-' + Math.floor(1000 + Math.random() * 9000);
      const eventObj = {
        id: eventId,
        raw,
        scrubbed: result.scrubbedText,
        detections: result.detections,
        threat: result.threatLevel,
        latency: result.latency,
        time: new Date().toLocaleTimeString()
      };
      events.unshift(eventObj);

      const feed = document.getElementById('socFeed');
      if (promptCount === 1) feed.innerHTML = '';

      const card = document.createElement('div');
      card.className = 'alert-card';
      card.onclick = () => showModal(eventObj);

      const pillClass = result.threatLevel === 'CLEAN' ? 'pill-clean' : (result.threatLevel === 'MEDIUM' ? 'pill-med' : 'pill-high');

      let tagsHtml = result.detections.map(d => '<span class="alert-tag">' + d.ruleName + ' &rarr; ' + d.tag + '</span>').join('');

      card.innerHTML = \`
        <div class="alert-top">
          <span class="pill \${pillClass}">\${result.threatLevel}</span>
          <span style="font-size:11px; color:var(--text-muted)">\${eventObj.time} &bull; \${result.latency}ms</span>
        </div>
        <div class="alert-summary">
          \${result.threatLevel === 'CLEAN' ? '✅ Clean message sent safely to AI' : '⚠️ Masked ' + result.detections.length + ' sensitive token(s)'}
        </div>
        \${tagsHtml ? '<div class="alert-tags">' + tagsHtml + '</div>' : ''}
      \`;

      feed.insertBefore(card, feed.firstChild);
    }

    function setPreset(type) {
      if (type === 'aws') {
        inputElem.value = "Please analyze this AWS configuration: AKIAIOSFODNN7EXAMPLE for my cloud deployment.";
      } else if (type === 'cc') {
        inputElem.value = "Need to issue a customer refund for credit card 4532890123456789 expiring next year.";
      } else if (type === 'pii') {
        inputElem.value = "Draft a welcome message to customer john.doe@enterprise.com or call him at 415-555-0192.";
      } else {
        inputElem.value = "Explain the difference between supervised and unsupervised machine learning algorithms.";
      }
      inputElem.focus();
    }

    function showModal(evt) {
      document.getElementById('modalTitle').textContent = 'Inspection Details • ' + evt.id;
      document.getElementById('modalRaw').textContent = evt.raw;
      document.getElementById('modalScrubbed').textContent = evt.scrubbed;
      document.getElementById('detailModal').style.display = 'flex';
    }

    function closeModal() {
      document.getElementById('detailModal').style.display = 'none';
    }
  </script>
</body>
</html>`;
}
