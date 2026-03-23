const flowUrl = "YOUR_FLOW_URL_HERE";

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