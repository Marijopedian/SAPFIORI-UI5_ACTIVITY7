sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Sorter",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (Controller, Sorter, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("sapips.training.odata.controller.Main", {
        onInit() {
          
        },

        onAfterRendering() {
            var oTable = this.byId("productsTable");
            var oBinding = oTable.getBinding("items");
            if (oBinding) {
                var oSorter = new sap.ui.model.Sorter("ProductName", false);
                var oFilter = new sap.ui.model.Filter("Discontinued", sap.ui.model.FilterOperator.EQ, false);
                oBinding.sort(oSorter);
                oBinding.filter([oFilter]);
    }
}

    });
});