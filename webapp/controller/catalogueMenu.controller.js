sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/core/UIComponent"
], (Controller, MessageToast, UIComponent) => {
    "use strict";

    return Controller.extend("demo.ladera.login.controller.catalogueMenu",
        {
          onInit() {
            
            },
            onTilePressMen : function(){
                MessageToast.show("Welcome To Men's Wear Section 🕵️");
                this.getOwnerComponent().getRouter().navTo("mensWear")
            },
            onLogoutPress : function(){
                MessageToast.show("Back to Welcome Page 🏠");
                this.getOwnerComponent().getRouter().navTo("welcomepage")
            }
        }
    )
}) 