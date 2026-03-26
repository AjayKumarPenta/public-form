// FORM A Power Automate URL
const FORM_A_URL =
"https://default98e9ba89e1a14e3890078bdabc25de.1d.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/f6a5bcbb67ad4eb0baa5b1dc4b0311be/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=j-Hnm2DOoKj3PMxRZ9l14O1lyHCI19dn-_wndkSJGw8";

// FORM B Power Automate URL
const FORM_B_URL =
"https://default98e9ba89e1a14e3890078bdabc25de.1d.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/62a3fded7c4e4910a95ca7a2f6f5e009/triggers/manual/paths/invoke?api-version=1";

// TAB SWITCHING
function openTab(evt, tabName) {
    let i, tabcontent, tabbuttons;

    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) tabcontent[i].style.display = "none";

    tabbuttons = document.getElementsByClassName("tab-button");
    for (i = 0; i < tabbuttons.length; i++)
        tabbuttons[i].classList.remove("active");

    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.classList.add("active");
}



// -------------------------
// FORM A SUBMISSION
// -------------------------

document.getElementById("formA_Form").addEventListener("submit", async e => {
    e.preventDefault();

    const payload = {
        category: a_category.value,
        registrationId: a_registrationId.value,
        startTime: a_startTime.value,
        completionTime: a_completionTime.value,
        email: a_email.value,
        mobile: a_mobile.value,
        name: a_name.value,
        lastModified: a_lastModified.value,
        registrationEmail: a_registrationEmail.value,
        qcTask: a_qcTask.value,
        overallRating: a_overallRating.value,
        overallComments: a_overallComments.value,
        workflowRating: a_workflowRating.value,
        workflowFeedback: a_workflowFeedback.value,
        documentationRating: a_documentationRating.value,
        documentationFeedback: a_documentationFeedback.value,
        softwareRating: a_softwareRating.value,
        softwareFeedback: a_softwareFeedback.value,
        toolingRating: a_toolingRating.value,
        toolingFeedback: a_toolingFeedback.value,
        hardwareRating: a_hardwareRating.value,
        hardwareFeedback: a_hardwareFeedback.value,
        wishlist: a_wishlist.value
    };

    const res = await fetch(FORM_A_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    messageA.innerText = res.ok ? "✔ Submitted!" : "✖ Error submitting";
    messageA.style.color = res.ok ? "green" : "red";
});


// -------------------------
// FORM B SUBMISSION
// -------------------------

document.getElementById("formB_Form").addEventListener("submit", async e => {
    e.preventDefault();

    const payload = {
        CA_a: CA_a.value,
        CA_b: CA_b.value,
        CA_c: CA_c.value,
        CA_d: CA_d.value,
        CA_e: CA_e.value,
        CA_f: CA_f.value,
        CA_g: CA_g.value,

        UFP_a: UFP_a.value,
        UFP_b: UFP_b.value,
        UFP_c: UFP_c.value,
        UFP_d: UFP_d.value,
        UFP_e: UFP_e.value,
        UFP_f: UFP_f.value,
        UFP_g: UFP_g.value,

        DS_a: DS_a.value,
        DS_b: DS_b.value,
        DS_c: DS_c.value,

        ORG_a: ORG_a.value,
        ORG_b: ORG_b.value,
        ORG_c: ORG_c.value,
        ORG_d: ORG_d.value,
        ORG_e: ORG_e.value,

        RD_a: RD_a.value,
        RD_b: RD_b.value,
        RD_c: RD_c.value,
        RD_d: RD_d.value
    };

    const res = await fetch(FORM_B_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    messageB.innerText = res.ok ? "✔ Documentation feedback sent!" : "✖ Error submitting";
    messageB.style.color = res.ok ? "green" : "red";
});