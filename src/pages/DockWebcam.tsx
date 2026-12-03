import ModulePage from "../components/ModulePage";

export default function DockWebcam() {
  return (
    <ModulePage
      title="Underwater Dock Webcam"
      moduleDescription="View live footage from the underwater dock webcam."
      learningDescription="This camera is mounted one meter above the bottom of the Yaquina Estuary at OSU's Hatfield Marine Science
            Center dock in Newport, OR. In view are the sandbag anchors for the Coastal Monitoring Station water quality
            instrument package. Guests at our HMSC Visitor Center may zoom and pan the camera view, and turn an LED
            light on and off. This camera's waterproof housing system was designed and built in the HMSC iLab. 
            Description sourced from: https://webcam.oregonstate.edu/krabby"
      content={
        <div className="aspect-video w-full overflow-hidden rounded-lg shadow-lg">
          <iframe
            className="h-full w-full"
            src="https://www.youtube.com/embed/_hg-GqSFD8A?autoplay=1&mute=1&controls=1&rel=0&playsinline=1"
            title="Underwater Dock Webcam"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      }
      dataPagePath="/DockWebcam"
      learningPagePath="/DockWebcam/learning"
    />
  );
}
