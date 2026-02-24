import './styles/index.css';

// Design System Demo for Job Notification App
// This demonstrates the complete design system foundation

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="app">
    <!-- Top Bar -->
    <header class="top-bar">
      <div class="top-bar__left">
        <span class="top-bar__app-name">Job Notification App</span>
      </div>
      <div class="top-bar__center">
        <div class="progress-indicator">
          <span>Step 1 of 5</span>
          <div class="progress-indicator__steps">
            <div class="progress-indicator__step progress-indicator__step--active"></div>
            <div class="progress-indicator__step"></div>
            <div class="progress-indicator__step"></div>
            <div class="progress-indicator__step"></div>
            <div class="progress-indicator__step"></div>
          </div>
        </div>
      </div>
      <div class="top-bar__right">
        <span class="badge badge--in-progress">In Progress</span>
      </div>
    </header>

    <!-- Context Header -->
    <section class="context-header">
      <h1 class="context-header__headline">Configure Job Alerts</h1>
      <p class="context-header__subtext">Set up personalized notifications for new opportunities that match your skills and preferences.</p>
    </section>

    <!-- Main Content -->
    <main class="main-content">
      <!-- Primary Workspace -->
      <div class="workspace">
        <section class="workspace__section">
          <h2 class="workspace__section-title">Alert Preferences</h2>
          
          <div class="form-group">
            <label class="form-label" for="job-title">Job Title Keywords</label>
            <input type="text" id="job-title" class="input" placeholder="e.g., Senior Product Designer">
            <p class="form-hint">Enter keywords separated by commas</p>
          </div>

          <div class="form-group">
            <label class="form-label" for="location">Location</label>
            <select id="location" class="select">
              <option value="">Select a location</option>
              <option value="remote">Remote</option>
              <option value="hybrid">Hybrid</option>
              <option value="onsite">On-site</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="salary">Minimum Salary</label>
            <input type="text" id="salary" class="input" placeholder="e.g., 80000">
          </div>

          <div class="flex gap-2 mt-4">
            <button class="btn btn--primary">Save Preferences</button>
            <button class="btn btn--secondary">Cancel</button>
          </div>
        </section>

        <section class="workspace__section">
          <h2 class="workspace__section-title">Notification Schedule</h2>
          
          <div class="card mb-3">
            <div class="flex justify-between items-center">
              <div>
                <h4 style="margin: 0 0 4px 0; font-family: var(--font-serif);">Daily Digest</h4>
                <p class="text-small text-secondary" style="margin: 0;">Receive a summary at 9:00 AM</p>
              </div>
              <button class="btn btn--ghost btn--sm">Configure</button>
            </div>
          </div>

          <div class="card">
            <div class="flex justify-between items-center">
              <div>
                <h4 style="margin: 0 0 4px 0; font-family: var(--font-serif);">Instant Alerts</h4>
                <p class="text-small text-secondary" style="margin: 0;">Get notified immediately for urgent roles</p>
              </div>
              <button class="btn btn--ghost btn--sm">Configure</button>
            </div>
          </div>
        </section>
      </div>

      <!-- Secondary Panel -->
      <aside class="secondary-panel">
        <div class="panel-card">
          <h3 class="panel-card__title">Current Step</h3>
          <div class="panel-card__content">
            <p>Define your job search criteria. This helps us filter relevant opportunities and send you only the most suitable matches.</p>
          </div>
        </div>

        <div class="panel-card">
          <h3 class="panel-card__title">Suggested Keywords</h3>
          <div class="panel-card__content">
            <p>Copy and customize these prompts for your search:</p>
          </div>
          <div class="prompt-box mb-3">
            <pre class="prompt-box__content">Product Manager
Product Owner
Program Manager
Technical PM</pre>
            <button class="prompt-box__copy-btn">Copy</button>
          </div>
          <div class="panel-card__actions">
            <button class="btn btn--secondary btn--sm">View More</button>
          </div>
        </div>

        <div class="panel-card">
          <h3 class="panel-card__title">Need Help?</h3>
          <div class="panel-card__content">
            <p>Our team can help optimize your alert settings for better results.</p>
          </div>
          <div class="panel-card__actions">
            <button class="btn btn--ghost btn--sm">Contact Support</button>
          </div>
        </div>
      </aside>
    </main>

    <!-- Proof Footer -->
    <footer class="proof-footer">
      <div class="proof-footer__content">
        <span class="proof-footer__label">Status</span>
        <ul class="checklist">
          <li class="checklist__item checklist__item--checked">
            <span class="checklist__box">
              <svg class="checklist__checkmark" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 5l3 3 5-6"/>
              </svg>
            </span>
            <span>UI Built</span>
          </li>
          <li class="checklist__item checklist__item--checked">
            <span class="checklist__box">
              <svg class="checklist__checkmark" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 5l3 3 5-6"/>
              </svg>
            </span>
            <span>Logic Working</span>
          </li>
          <li class="checklist__item">
            <span class="checklist__box"></span>
            <span>Test Passed</span>
          </li>
          <li class="checklist__item">
            <span class="checklist__box"></span>
            <span>Deployed</span>
          </li>
        </ul>
      </div>
    </footer>
  </div>
`;
