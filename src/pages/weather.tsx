import ModulePage from "../components/ModulePage";
import WeatherContent from "../components/WeatherContent";

export default function Weather() {
    return (
        <ModulePage
            title="Weather Data"
            moduleDescription="Explore the weather data collected by the weather station based in HMSC."
            learningDescription="Learn about how the weather can affect marine life and marine ecosystems."
            content={<WeatherContent />}
            dataPagePath="/Weather"
            learningPagePath="/Weather/learning"
        />
    )
}