import ModulePage from "../components/ModulePage";
import WeatherContent from "../components/WeatherContent";

export default function Weather() {
    return (
        <ModulePage
            title="Weather Data"
            moduleDescription="Explore the weather data collected by the weather station."
            learningDescription="Learn about the weather station and how it collects data."
            content={<WeatherContent />}
            dataPagePath="/Weather"
            learningPagePath="/Weather/learning"
        />
    )
}