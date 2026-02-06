sap.ui.define(
    [
        'sap/fe/core/PageController'
    ],
    function(PageController) {
        'use strict';

        return PageController.extend('project1.ext.view.Rollouts', {
            /**
             * Called when a controller is instantiated and its View controls (if available) are already created.
             * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
             * @memberOf project1.ext.view.Rollouts
             */
            onInit: function () {
                 PageController.prototype.onInit.apply(this, arguments); // needs to be called to properly initialize the page controller
            },

            /**
             * Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
             * (NOT before the first rendering! onInit() is used for that one!).
             * @memberOf project1.ext.view.Rollouts
             */
            //  onBeforeRendering: function() {
            //
            //  },

            /**
             * Called when the View has been rendered (so its HTML is part of the document). Post-rendering manipulations of the HTML could be done here.
             * This hook is the same one that SAPUI5 controls get after being rendered.
             * @memberOf project1.ext.view.Rollouts
             */
            //  onAfterRendering: function() {
            //
            //  },

            /**
             * Called when the Controller is destroyed. Use this one to free resources and finalize activities.
             * @memberOf project1.ext.view.Rollouts
             */
            //  onExit: function() {
            //
            //  }

            onRNameChange: function(oEvent) {

                debugger;
                var oSelectedItem = oEvent.getParameter("selectedItem");
                var sSelectedKey = oSelectedItem ? oSelectedItem.getKey() : null;

                var oView = this.getView();
                var oModel = oView.getModel();

                // Assuming 'rollouts' is the entity set you want to filter
                var oBinding = oView.byId("yourTableOrListId").getBinding("items");

                if (sSelectedKey) {
                    var oFilter = new sap.ui.model.Filter("name", sap.ui.model.FilterOperator.EQ, sSelectedKey);
                    oBinding.filter([oFilter]);
                } else {
                    oBinding.filter([]);
                }
            }
        });
    }
);
