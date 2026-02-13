import Image from 'next/image';

export default function LocationPage() {
  return (
    <>
      <h2>Sijainti ja kulkuyhteydet</h2>
      <div>
        Sijainti kartalla:
      </div>
      <div className="location-flex">
        <div className="location-map">
          <Image src="/assets/location.jpeg" alt="Niestatupa sijainti kartalla" width={600} height={400} />
        </div>
        <div className="location-distances">
          <b>Etäisyydet:</b>
          <ul>
            <li>Laduille 100 m</li>
            <li>Jounin kauppakeskus 1 km</li>
            <li>Äkäshotelli 400 m</li>
            <li>Bussipysäkit 200 m</li>
            <li>Luontokeskus Kellokas 1,9 km</li>
            <li>Rinteet (Y1) 2,8 km</li>
          </ul>
        </div>
      </div>
      <p>
        <a href="https://www.kolarinbussi.fi/" target="_blank" rel="noopener noreferrer">Junabussi Kolarista</a>. 
        Pysäkki Äkäshotelli. (<a href="https://www.kolarinbussi.fi/liput" target="_blank" rel="noopener noreferrer">Osta lippu</a>)
      </p>
      <p>
        <a href="https://www.rundgrenoy.fi/lentokenttabussi" target="_blank" rel="noopener noreferrer">Lentokenttäbussi</a> Kittilän kentältä. 
        (<a href="https://liput.matkahuolto.fi/connectionsearch?lang=fi&departurePlaceId=p208&arrivalPlaceId=s51697&departureDate=2025-12-12#breadcrumb">Osta lippu</a>) 
        Pysäkit Röhkömukka ja Takamettäntie kts. <a href="https://yllas.fi/skibus/">ski-bus</a>.
      </p>
      <p>
        <a></a>
      </p>
    </>
);
}