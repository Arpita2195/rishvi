import { ArrowRight, ArrowUpRight } from 'lucide-react'
import * as d from './data'

export default function FeaturedServices({ url }) {
  const num = (i) => String(i + 1).padStart(2, '0')

  return (
    <section className="fs" aria-labelledby="featured-services-heading">
      <div className="fs-inner">
        <div className="fs-head">
          <p className="fs-kicker">Featured Services</p>
          <h2 id="featured-services-heading" className="fs-h">
            Build Audience and Grow Your Business
          </h2>
          <p className="fs-lead">
            Offering tailored solutions to meet your unique needs with our
            featured services.
          </p>
        </div>

        <ul className="fs-rows">
          {d.services.map(([, title, desc, cta, href], i) => (
            <li key={title} className="fs-row">
              <span className="fs-idx" aria-hidden="true">{num(i)}</span>
              <h3 className="fs-name">{title}</h3>
              <div className="fs-reveal">
                <p>{desc}</p>
                <a className="fs-cta" href={url(href)}>
                  <span>{cta}</span>
                  <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
              <ArrowUpRight className="fs-arrow" size={34} strokeWidth={1.5} aria-hidden="true" />
            </li>
          ))}
          <li className="fs-row fs-all">
            <a className="fs-all-link" href={url('/services/')}>
              <span>View All Services</span>
              <ArrowUpRight size={34} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
