sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
      "sap/ui/core/Fragment",
    "sap/ui/core/UIComponent"
], (Controller, MessageToast,) => {
    "use strict";

    return Controller.extend("demo.ladera.login.controller.Login_screen", {
        onInit() {
             var oView = this.getView();
            oView.byId("newuser").setVisible(false);
        },
        onLoginPress: function () {
            var ousername = this.byId("username").getValue().trim();
            var ouserpass = this.byId("password").getValue().trim();

            if (!ousername || !ouserpass) {
                MessageToast.show("Please enter both username and password ‼️");
                return;
            }

            var oAppModel = this.getView().getModel("credentials");
            var oUsers = oAppModel.getProperty("/Users") || [];
            var bValid = false;

            for (var i = 0; i < oUsers.length; i++) {

                if (oUsers[i].username === ousername && oUsers[i].password === ouserpass) {
                    bValid = true;
                    MessageToast.show("Welcome " + oUsers[i].role + "! 👋");
                    this.getOwnerComponent().getRouter().navTo("welcomepage")  
                }
            }
            if (!bValid) {
                MessageToast.show("Invalid username or password 🙅🏻‍♀️");
            }
        },
        onNewUser: function () {
            MessageToast.show("New User Details 🙋‍♂️");
            var oView = this.getView();
            oView.byId("loginContainer").setVisible(false);
            oView.byId("newuser").setVisible(true);
        },
        onCancel : function(){
             MessageToast.show("Action Canceled🚫");
             var oView = this.getView();
            oView.byId("loginContainer").setVisible(true);
            oView.byId("newuser").setVisible(false);
        },
        onCreateUser : function (){
    var ouserName         = this.byId("Name1").getValue();
    var ousergender       = this.byId("genderSelect1").getSelectedKey();
    var ousermail         = this.byId("mailid1").getValue();
    var ouserpassnew      = this.byId("passwordnew1").getValue();
    var ouserconfirmpass  = this.byId("confirmpass1").getValue();
    var ouserphone        = this.byId("phone1").getValue();
            if (!ouserName ||  !ousermail || !ouserpassnew || !ouserconfirmpass || !ousergender ) {
                MessageToast.show("Please Fill mandatory Details ❗");
                return;
            }

            if ( ouserpassnew != ouserconfirmpass ){
                MessageToast.show("Password Mismatched 🙅🏻‍♀️");
                return;
            }
             MessageToast.show("User Created Sucessfully 🙋‍♂️ ");
             var oView = this.getView();
             oView.byId("loginContainer").setVisible(true);
             oView.byId("newuser").setVisible(false);
        },
        onForgotPassword : function (){
            var ousername = this.byId("username").getValue().trim();
            if (!ousername){
                MessageToast.show("Please enter your Username or Email");
            }
            if (ousername){
            MessageToast.show("Reset link has been sent to your Mail 📩");
            }
        }
    });
});