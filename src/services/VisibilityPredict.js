export function visibilityLevel(visibility) {
    if (visibility < 1000) {
        return { level: "Very Poor", message: "Dense fog, dangerous for driving.", className: "very-poor" };
    } else if (visibility < 3000) {
        return { level: "Poor", message: "Fog, dust, or heavy rain affecting visibility.", className: "poor" };
    } else if (visibility < 5000) {
        return { level: "Moderate", message: "Limited visibility due to weather.", className: "moderate" };
    } else if (visibility < 10000) {
        return { level: "Good", message: "Clear visibility with minor haze.", className: "good" };
    } else {
        return { level: "Excellent", message: "Clear and far visibility.", className: "excellent" };
    }
}
