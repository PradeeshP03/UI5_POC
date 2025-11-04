sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("demo.ladera.login.controller.App", {
     onInit() {
        this.getOwnerComponent().getRouter().attachRouteMatched(this.onRouteMatched, this);
      },
      onRouteMatched: function (oEvent) {
      var sRouteName = oEvent.getParameter("name");
      var oPage = this.byId("barid");
      if (sRouteName == "RouteLogin_screen") {
        oPage.setVisible(false);
      } else {
        oPage.setVisible(true);
      }
    }
  });
});