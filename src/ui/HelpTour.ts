const STORAGE_KEY = "evacuation-lab-help-v1";
const STEPS = [
  ["Set up an experiment", "Choose a building, crowd size and routing strategy below. Start with 100 people and Congestion Aware. Use the same settings to reproduce a run."],
  ["Start, pause and finish", "Start experiment opens the live run. Start, Pause and Reset are in Experiment controls beside the map. When everyone is out, the results screen reports total time and people per exit."],
  ["Explore the same run in 2D and 3D", "The 2D plan / 3D view buttons sit above the building map. In the stadium, choose 2D overview or Architectural 3D. Switching views keeps the same evacuation; drag to explore the 3D view."],
  ["Read progress, congestion and paths", "Evacuated above the building map shows people out / total in either view. Green, yellow and red mean increasing congestion. Show paths in Experiment controls starts on; turn it off for a less busy view. Amber people have just changed exits."],
  ["Edit an existing layout", "Choose Edit layout first on setup, or find Layout editor below the building map. Drawing pauses the run and uses the 2D plan. Save layout downloads JSON; Load layout restores it. Invalid edits show a message."],
  ["Compare routes and review results", "Open Compare strategies below the building map, choose strategies and algorithms, then Run comparison. The same starting crowd is used for each variant. Download results CSV saves the measurements. In the stadium, select a person or section to inspect its routes."],
] as const;

/** A non-blocking guide to existing controls; it never changes simulation state. */
export class HelpTour {
  private step = 0;
  private panel: HTMLElement;
  private button: HTMLButtonElement;
  constructor() {
    this.button = document.querySelector<HTMLButtonElement>("#help-toggle")!;
    this.panel = document.querySelector<HTMLElement>("#help-tour")!;
    this.panel.innerHTML = `<div class="help-tour-heading"><span class="eyebrow">QUICK START</span><button type="button" id="help-skip">Skip guide</button></div>
      <div aria-live="polite" aria-atomic="true"><p id="help-step" class="field-help"></p><h2 id="help-title"></h2><p id="help-description"></p></div>
      <div class="help-tour-actions"><button type="button" id="help-back">Back</button><button type="button" id="help-next" class="primary">Next</button><span>Reopen this guide anytime with Help.</span></div>`;
    this.button.addEventListener("click", () => {
      if (this.panel.hidden) { this.step = 0; this.show(); this.panel.scrollIntoView({ block: "nearest" }); }
      else this.dismiss();
    });
    this.panel.querySelector("#help-skip")!.addEventListener("click", () => this.dismiss());
    this.panel.querySelector("#help-back")!.addEventListener("click", () => { this.step = Math.max(0, this.step - 1); this.render(); });
    this.panel.querySelector("#help-next")!.addEventListener("click", () => {
      if (this.step === STEPS.length - 1) this.dismiss();
      else { this.step++; this.render(); }
    });
    this.panel.addEventListener("keydown", event => { if (event.key === "Escape") this.dismiss(); });
    let seen = false;
    try { seen = localStorage.getItem(STORAGE_KEY) === "seen"; } catch { /* Private browsing may disable storage. */ }
    if (!seen) this.show();
  }
  private show() {
    this.panel.hidden = false;
    this.button.setAttribute("aria-expanded", "true");
    this.render();
  }
  private dismiss() {
    this.panel.hidden = true;
    this.button.setAttribute("aria-expanded", "false");
    try { localStorage.setItem(STORAGE_KEY, "seen"); } catch { /* Help remains usable without storage. */ }
    this.button.focus({ preventScroll: true });
  }
  private render() {
    this.panel.querySelector("#help-step")!.textContent = `Step ${this.step + 1} of ${STEPS.length}`;
    this.panel.querySelector("#help-title")!.textContent = STEPS[this.step][0];
    this.panel.querySelector("#help-description")!.textContent = STEPS[this.step][1];
    this.panel.querySelector<HTMLButtonElement>("#help-back")!.disabled = this.step === 0;
    this.panel.querySelector("#help-next")!.textContent = this.step === STEPS.length - 1 ? "Finish guide" : "Next";
  }
}
