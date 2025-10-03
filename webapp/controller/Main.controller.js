sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "demo/utils/debounce"
  ], function (Controller, JSONModel, Filter, FilterOperator, debounce) {
    "use strict";
  
    return Controller.extend("demo.controller.Main", {
      onInit: function () {
        const data = {
          items: [
            { name: "Apple", origin: "USA" },
            { name: "Banana", origin: "Ecuador" },
            { name: "Grape", origin: "Italy" },
            { name: "Orange", origin: "Spain" },
            { name: "Pear", origin: "Portugal" },
            { name: "Pineapple", origin: "Costa Rica" },
            { name: "Mango", origin: "India" },
            { name: "Watermelon", origin: "Turkey" },
            { name: "Peach", origin: "Greece" },
            { name: "Plum", origin: "Serbia" }
          ]
        };
  
        this.getView().setModel(new JSONModel(data));
        // bind 'this' and debounce
        this._applyFilterDebounced = debounce(this._applyFilter.bind(this), 300);
        this._updateStatus();
      },
  
      onSearchLive: function (oEvent) {
        const q = (oEvent.getParameter("newValue") || "").trim();
        this._applyFilterDebounced(q);
      },
  
      _applyFilter: function (q) {
        const binding = this.byId("list").getBinding("items");
        const filters = q ? [new Filter("name", FilterOperator.Contains, q)] : [];
        binding.filter(filters, "Application");
        this._updateStatus();
      },
  
      _updateStatus: function () {
        const len = this.byId("list").getBinding("items").getLength();
        this.byId("status").setText(len === 0 ? "No results" : `${len} item(s)`);
      }
    });
  });