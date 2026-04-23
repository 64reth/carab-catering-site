import SectionIntro from '../components/SectionIntro';
import { cafeMenu } from '../data/siteData';

export default function CafeMenuPage() {
  return (
    <section className="section page-top">
      <div className="container">
        <SectionIntro eyebrow="Cafe menu" title="Fresh plates, warm drinks, easy afternoons.">
          <p>
            A sample cafe menu for the Brunel Happy Hub. Swap items and prices as needed.
          </p>
        </SectionIntro>

        <div className="menu-stack">
          {cafeMenu.map((group) => (
            <article className="menu-group" key={group.category}>
              <h3>{group.category}</h3>
              <div className="menu-items">
                {group.items.map((item) => (
                  <div className="menu-item" key={item.name}>
                    <div>
                      <h4>{item.name}</h4>
                      <p>{item.description}</p>
                    </div>
                    <strong>{item.price}</strong>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
