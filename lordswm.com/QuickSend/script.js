/** @type {HTMLElement} */
let mailActions = document.querySelector('input[type="submit"]').parentElement;

/** @type {HTMLElement} */
let savePresetBtn = h("button", {
  type: "button",
  textContent: "Save as Preset",
});
savePresetBtn.style.marginRight = "1em";
savePresetBtn.addEventListener("click", savePreset);

mailActions.prepend(savePresetBtn);

function savePreset(event) {
  let subject = document.querySelector('input[name="subject"]')?.value;
  let message = document.querySelector('textarea[name="msg"]')?.value;
  let preset = pandora.get("lwm_GM_quick_send", {});
  preset[subject] = { subject, message };
  pandora.set("lwm_GM_quick_send", preset);
  showPreset();
}

function deletePreset(subject) {
  let preset = pandora.get("lwm_GM_quick_send", {});
  delete preset[subject];
  pandora.set("lwm_GM_quick_send", preset);
  showPreset();
}

function quickSend(subject) {
  let preset = pandora.get("lwm_GM_quick_send", {});
  let { message } = preset[subject];
  document.querySelector('input[name="subject"]').value = subject;
  document.querySelector('textarea[name="msg"]').value = message;
  let form = document.querySelector('form[action="sms-create.php"]');
  form.submit();
}

function showPreset() {
  let preset = pandora.get("lwm_GM_quick_send", {});
  if (Object.keys(preset).length > 0) {
    let form = document.querySelector('form[action="sms-create.php"]');
    let savedPresets = h(
      "ul",
      { className: "lwm_GM_quick_send_dialog wblight" },
      ...Object.entries(preset).map(([key, value]) => {
        return h(
          "li",
          {},
          h("div", { textContent: value.subject }),
          h("input", { type: "text", value: value.message }),
          h("button", {
            type: "button",
            textContent: "Send",
            onclick: () => quickSend(key),
          }),
          h("button", {
            type: "button",
            textContent: "Delete Preset",
            onclick: () => deletePreset(key),
          })
        );
      })
    );
    form.appendChild(savedPresets);
    form.style.display = "inline-flex";
  } else {
    document.querySelector(".lwm_GM_quick_send_dialog")?.remove();
  }
}

showPreset();
