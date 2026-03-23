const flowUrl = "https://default98e9ba89e1a14e3890078bdabc25de.1d.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/f6a5bcbb67ad4eb0baa5b1dc4b0311be/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=j-Hnm2DOoKj3PMxRZ9l14O1lyHCI19dn-_wndkSJGw8";

document.getElementById("feedbackForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const body = {
        category: category.value,
        registrationId: registrationId.value,
        startTime: startTime.value,
        completionTime: completionTime.value,
        email: email.value,
        mobile: mobile.value,
        name: name.value,
        lastModified: lastModified.value,
        registrationEmail: registrationEmail.value,
        qcTask: qcTask.value,
        overallRating: overallRating.value,
        overallComments: overallComments.value,
        workflowRating: workflowRating.value,
        workflowFeedback: workflowFeedback.value,
        documentationRating: documentationRating.value,
        documentationFeedback: documentationFeedback.value,
        softwareRating: softwareRating.value,
        softwareFeedback: softwareFeedback.value,
        toolingRating: toolingRating.value,
        toolingFeedback: toolingFeedback.value,
        hardwareRating: hardwareRating.value,
        hardwareFeedback: hardwareFeedback.value,
        wishlist: wishlist.value
    };

    const res = await fetch(flowUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    });

    if (res.ok) {
        message.innerText = "✔ Feedback submitted successfully!";
        message.style.color = "green";
        document.getElementById("feedbackForm").reset();
    } else {
        message.innerText = "❌ Error submitting feedback.";
        message.style.color = "red";
    }
});