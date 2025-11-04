/*global QUnit*/

sap.ui.define([
	"demo/ladera/login/controller/Login_screen.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Login_screen Controller");

	QUnit.test("I should test the Login_screen controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
