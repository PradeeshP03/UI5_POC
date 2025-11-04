sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/core/UIComponent"
], (Controller, MessageToast, UIComponent) => {
    "use strict";

    return Controller.extend("demo.ladera.login.controller.welcomepage",
        {
            onInit() { },
            onLogoutPress: function () {
                MessageToast.show("Logging out...📴");
                this.getOwnerComponent().getRouter().navTo("RouteLogin_screen")
            },
            onCataloguePress : function (){
                MessageToast.show("Catalogue Loading 📖");
                this.getOwnerComponent().getRouter().navTo("catalogueMenu")
            },
            onHeirarchyPress : function (){
                 this.getOwnerComponent().getRouter().navTo("heirarchy")
            },
                onAfterRendering: function () {
    var oCarousel = this.byId("mainCarousel");
    var iIndex = 0;
    var aPages = oCarousel.getPages();
 
    setInterval(function () {
        iIndex = (iIndex + 1) % aPages.length;
        oCarousel.setActivePage(aPages[iIndex]);
    }, 2000); // every 2 seconds
}
        }
    )
}) 