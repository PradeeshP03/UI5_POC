sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/core/UIComponent"
], (Controller, MessageToast, UIComponent) => {
    "use strict";

    return Controller.extend("demo.ladera.login.controller.reviewCart",
        {
          onInit() {
             if (!this.order) {
                this.order = new sap.ui.xmlfragment("userId","demo.ladera.login.view.order", this);
                this.getView().addDependent(this.order);
                 }
            },
            onOrder :function(){
                   MessageToast.show("Order Placed ✅");
                   this.order.open();
            },
            onHomePress:function(){
                MessageToast.show("Back to Home Page 🏠");
                 this.getOwnerComponent().getRouter().navTo("welcomepage") 
            },
            onLogoutPress : function(){
                MessageToast.show("Back To Men's Wear ♂️");
                this.getOwnerComponent().getRouter().navTo("mensWear") 
            },
            onCreateNew : function(){
                MessageToast.show("Creating New Cart 🔔");
                this.getOwnerComponent().getRouter().navTo("catalogueMenu") 
            }
        }
    )
}) 