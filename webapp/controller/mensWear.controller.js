sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/core/UIComponent"
], (Controller, MessageToast, UIComponent) => {
    "use strict";

    return Controller.extend("demo.ladera.login.controller.mensWear",
        {
          onInit() {
              if (!this.shirt) {
                this.shirt = new sap.ui.xmlfragment("userId","demo.ladera.login.view.shirt", this);
                this.getView().addDependent(this.shirt);
            }
            },
            onTilePressShirt : function(){
                MessageToast.show("Select Items 👉🏻");
                this.shirt.open();

            },
            onCancelDialog: function () {
                MessageToast.show("Action Canceled 🚫!");
               this.shirt.close();
            },
            onAddToCart: function () {
                // Handle cart addition
                sap.m.MessageToast.show("Item added to cart 🛍️!");
                this.shirt.close();
            },
            onVendorContact : function () {
                // Handle cart addition
                sap.m.MessageToast.show("Mail has been sent to Vendor 📩");
                this.shirt.close();
            },
            onLogoutPress : function(){
                MessageToast.show("Returning to Catalogue 📖");
                this.getOwnerComponent().getRouter().navTo("catalogueMenu") 
            },
            onBillCart : function(){
                MessageToast.show(" Order Summary 📋");
                this.getOwnerComponent().getRouter().navTo("reviewCart") 
            }
        }
    )
}) 