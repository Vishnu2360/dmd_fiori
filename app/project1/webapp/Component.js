sap.ui.define(
  ["sap/fe/core/AppComponent"],
  function (AppComponent) {
    "use strict";

    return AppComponent.extend("project1.Component", {
      metadata: { manifest: "json" },

      init: function () {
        AppComponent.prototype.init.apply(this, arguments);

        sap.ui.require(
          [
            "sap/m/Button",
            "sap/m/Bar",
            "sap/m/MessageToast",
            "sap/ui/core/routing/HashChanger",
            "project1/ext/controller/Logout_handler"
          ],
          function (Button, Bar, MessageToast, HashChanger, LogoutHandler) {

            sap.ui.getCore().attachInit(function () {

              var headerTarget = document.getElementById("globalHeader");
              console.log("globalHeader found?", !!headerTarget, headerTarget);

              var logoutBtn = new Button({
                text: "Logout",
                press: function () {
                  try {
                    if (LogoutHandler && typeof LogoutHandler.logout_method === "function") {
                      LogoutHandler.logout_method();
                      return;
                    }
                  } catch (e) {}

                  sessionStorage.clear();
                  localStorage.clear();
                  MessageToast.show("Logged out");
                  HashChanger.getInstance().replaceHash("");
                }
              });
              var logo = new sap.m.Image({
             src: "images/logo-img.png",
             height: "32px",     // perfect for 48px header
            decorative: false
            });

            var appTitle = new sap.m.Title({
            text: "Migration Dashboard",
            level: "H4"   // perfect size for headers
            });

              var headerBar = new Bar({
                contentLeft: [logo],
                contentMiddle: [appTitle],
                contentRight: [logoutBtn]
              });

              function setHeaderVisible(bVisible) {
                headerBar.setVisible(bVisible);
                document.body.classList.toggle("hasGlobalHeader", bVisible);

                if (headerTarget) {
                  headerTarget.style.display = bVisible ? "block" : "none";
                  headerTarget.style.height = bVisible ? "48px" : "0px";
                  headerTarget.style.pointerEvents = bVisible ? "auto" : "none";
                }
              }

              // Place header into DOM
              if (headerTarget) {
                headerBar.placeAt(headerTarget);
              } else {
                console.error("❌ globalHeader DIV missing in index.html");
                headerBar.placeAt(document.body);
              }

            //  headerBar.addStyleClass("globalHeaderBar");

              // Show/hide based on hash ("" = login)
              function updateHeaderFromHash() {
                var sHash = HashChanger.getInstance().getHash(); // e.g. "Waves(1)"
                console.log("hash:", sHash);
                setHeaderVisible(!!sHash);
              }

              updateHeaderFromHash();
              HashChanger.getInstance().attachEvent("hashChanged", updateHeaderFromHash);

            });
          }
        );
      }
    });
  }
);
