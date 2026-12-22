/* ==========================================================================
   APPLICATION ENTRY POINT (app.js)
   Purpose: Creates the Model, View, and Controller objects and initializes
   the portfolio once the HTML page finishes loading.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const model = new PortfolioModel();
  const view = new PortfolioView();
  const controller = new PortfolioController(model, view);

  controller.init();
});
