<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Emergency Hotline</title>
    <link rel="manifest" href="manifest.json" />
    <meta name="theme-color" content="#b00020" />
    <link rel="stylesheet" href="styles.css" />
    <script src="app.js"></script>
    
<body>
    <header class="app-header">
        <div class="brand">
            <span class="logo" aria-hidden="true">⛑️</span>
            <h1>Emergency Hotline</h1>
        </div>
        <div class="status-wrap">
            <span id="netStatus" class="net ok" aria-live="polite">Online</span>
            <button id="testMode" class="chip" aria-pressed="false" title="Prevent real calls while testing">Test Mode: ON</button>
            <button id="testMode">Test Mode</button>
        </div>
    </header>

    <main class="app-main">
        <section class="card primary" aria-labelledby="primary-title">
            <h2 id="primary-title">Primary Emergency</h2>
            <p class="muted">Calls your country's main emergency number.</p>
            <button id="btnCallPrimary" class="btn danger xl" aria-label="Call primary emergency number">Call 911</button>
            <p class="tiny muted">Tip: In many areas, 911 connects you to police, fire or medical dispatch.</p>
        </section>

        <section class="card" aria-labelledby="services-title">
            <h2 id="services-title">Services</h2>
            <div class="grid">
                <button id="btnPolice" class="btn warn" aria-label="Call police">Police</button>
                <button id="btnFire" class="btn warn" aria-label="Call fire department">Fire</button>
                <button id="btnAmbulance" class="btn warn" aria-label="Call ambulance">Ambulance</button>
                <button id="btnCoastGuard" class="btn warn" aria-label="Call coast guard">Coast Guard</button>
                <button id="btnDisaster" class="btn warn" aria-label="Call disaster hotline">Disaster</button>
                <button id="btnElectric" class="btn warn" aria-label="Call electric utility">Electric</button>
            </div>
        </section>

        <section class="card" aria-labelledby="quick-actions-title">
            <h2 id="quick-actions-title">Quick Actions</h2>
            <div class="grid">
                <button id="btnSMSBlank" class="btn">Open SMS</button>
                <button id="btnLocLink" class="btn">Create Location Link</button>
            </div>
            <div id="locStatus" class="status" role="status" aria-live="polite"></div>
            <div class="row">
                <label class="label" for="locOutput">Location Link</label>
                <input id="locOutput" class="input" type="text" readonly placeholder="No location yet" />
            </div>
        </section>

        <section class="card" aria-labelledby="settings-title">
            <h2 id="settings-title">Settings</h2>
            <p class="muted">Customize numbers. Your changes are saved on this device</p>
            <div class="form-grid">
                <div>
                    <label class="label" for="nPrimary">Primary (default)</label>
                    <input id="nPrimary" class="input" type="tel" placeholder="911"
            </div>
            <div>
                <label class="label" for="nPolice">Police</label>
                <input id="nPolice" class="input" type="tel" placeholder="(fallback: Primary)" />
            </div>
            <div>
                <label class="label" for="nFire">Fire</label>
                <input id="nFire" class="input" type="tel" placeholder="(fallback: Primary)" />
            </div>
            <div>
                <label class="label" for="nAmbulance">Ambulance</label>
                <input id="nAmbulance" class="input" type="tel" placeholder="(fallback: Primary)" />
            </div>
            <div>
                <label class="label" for="nCoast">Coast Guard</label>
                <input id="nCoast" class="input" type="tel" placeholder="Optional" />
            </div>
            <div>
                <label class="label" for="nDisaster">Disaster</label>
                <input id="nDisaster" class="input" type="tel" placeholder="Optional" />
            </div>
            <div>
                <label class="label" for="nElectric">Electric Utility</label>
                <input id="nElectric" class="input" type="tel" placeholder="Optional" />
            </div>
            </div>

            <div class="row">
                <label class="switch">
                    <input id="confirmDial" type="checkbox" checked />
                    <span>Confirm before dialing</span>
                </label>
            </div>

            <div class="grid">
                <button id="btnSave" class="btn success" >Save</button>
                <button id="btnReset" class="btn light">Reset</button>
            </div>
        </section>

        <section class="card-soft" aria-labelledby="firstaid-title">
            <h2 id="firstaid-title">First Aid Do's and Don'ts</h2>
            <p class="muted">Quick, general guidance while waiting for help. For serious conditions, call emergency services immediately.</p>
            <a class="btn outline" href="firstaid.html" aria-label="Open first aid guide">Open First Aid Guide (Offline)</a>
        </section>
    </main>

    <footer class="app-footer">
        This tool assists with contacting help. It does not replace professional medical care.
    </footer>

    <script src="https://code.jquery.com/jquery-3.6.0min.js"></script>
    <script src="app.js"></script>
</body>
</html>
