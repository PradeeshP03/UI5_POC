sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/core/UIComponent"
], (Controller, MessageToast, UIComponent) => {
    "use strict";

    return Controller.extend("demo.ladera.login.controller.heirarchy",
        {
          onInit() {
            const oModel = new sap.ui.model.json.JSONModel("model/tree.json");
            this.getView().setModel(oModel);
            },
            onnavback : function (){
                this.getOwnerComponent().getRouter().navTo("welcomepage")
            }
            
        }
    )
}) 