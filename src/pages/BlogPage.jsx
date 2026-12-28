import { useEffect } from "react";
import "./PageShell.css";
import "./BlogPage.css";
import blogHeroImg from "../assets/BlogSlider.png";
import logoImg from "../assets/anandamhomeslogo.png";
import blogCardImg from "../assets/Anandamblog1.png";
import weekendHomeGuideImg from "../assets/Weekend Home Plots Near Ahmedabad.png";
import plottedDevelopmentGuideImg from "../assets/Aerial Plotted Development Near Ahmedabad.png";
import lothalCorridorImg from "../assets/Plots in Lothal Why the Lothal-Dholera Corridor is Emerging as Gujarat's Next Real Estate Destination.png";
import weekendHomeImg from "../assets/Weekend Home Plots Near Ahmedabad Why Families Are Choosing Lothal Over the Usual Getaway Spots.png";
import microLocationImg from "../assets/Plots in Lothal Why the Lothal-Dholera Corridor is the Next Growth Hub.png";
import dholeraExpresswayImg from "../assets/Dholera Expressway Property Investment How Connectivity Shapes Land Value in Gujarat.png";
import dholeraSIRSmartCityImg from "../assets/Dholera SIR Smart City Investment_ Understanding Dholera SIR Investment Plots and Dholera Smart City Plots.png";
import dmicRealEstateImg from "../assets/How Dholera Became Gujarat's Most Watched Land Market.png";
import clearTitlePlotsImg from "../assets/Clear Title Residential Plots Gujarat 10 Legal Checks Every Buyer Must Make.png";
import premiumUNESCOPlotsImg from "../assets/Premium Plots Near UNESCO Heritage Site_ Exploring Lothal, Dholera and Long-Term Investment Plots in Gujarat.png";
import dholeraSmartCityPlotsImg from "../assets/DholeraSmartCityPlots.png";
import plotsNearDholeraAirportImg from "../assets/Plots near Dholera international airport.png";
import sttGdcImg from "../assets/STT GDC Dholera ₹8,000–₹10,000 Crore Data Centre Investment Under Evaluation.png";
import railwayImg from "../assets/Western Railway Issues ₹18,901.68 Crore EPC Tender for Sarkhej-Dholera Semi High-Speed Rail Line.png";
import dholeraSIRInvestmentPlotsImg from "../assets/Dholera SIR Investment Plots What Smart Buyers Should Know Before Investing.png";
import plotsInLothalImg from "../assets/Plots in Lothal A Buyer's Guide to Land Near Gujarat's Ancient Harappan Port.png";
import anandamExoticaLothalImg from "../assets/Anandam Exotica Lothal A Gated Plotted Community With Clear Titles in Gujarat's Growth Corridor.png";
import buyPlotsInGujaratImg from "../assets/Buy Plots in Gujarat A Practical Guide to Long-Term Investment and Weekend Home Land.png";
import plotsInLothalResidentialImg from "../assets/PlotsInLothalResidentialLand.png";
import dholeraSIRInvestmentPlotsGuideImg from "../assets/Dholera SIR Investment Plots Understanding the Future of Real Estate Investment in Gujarat.png";
import gatedCommunityPlotsGujaratImg from "../assets/GatedCommunityPlotsGujaratNew.png";
import lothalDholeraCorridorConnectivityImg from "../assets/LothalDholeraCorridorPlotsInfrastructure.png";
import buyPlotsGujaratCompleteGuideImg from "../assets/BuyPlotsGujaratCompleteGuide.png";
import dholeraSIR2027WatchlistImg from "../assets/Your 2027 Watchlist of Dholera SIR Smart City Investment Milestones Before You Buy a Plot.png";
import weekendHomeCostsImg from "../assets/What Owning Weekend Home Plots Near Ahmedabad Really Costs You Beyond the Plot Price.png";
import plotsNearDholeraSIRVerificationImg from "../assets/What to Verify Before Booking Any of the Plots near Dholera SIR.png";
import longTermInvestmentPlotsGujaratImg from "../assets/How to Judge Long Term Investment Plots Gujarat Buyers Can Hold with Patience.png";
import { useCallModal } from "../context/CallModalContext";

const CallNowBtn = () => {
  const { setOpen } = useCallModal();
  return (
    <button onClick={() => setOpen(true)} className="page-hero__call-btn" aria-label="Call Now" type="button">
      <span className="page-hero__call-btn__icon">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
        </svg>
      </span>
      <span className="page-hero__call-btn__text">Call Now</span>
    </button>
  );
};

const BLOGS = [
  {
    tag: "Legal Guide",
    date: "December 2026",
    title: "What to Verify Before Booking Any of the Plots near Dholera SIR",
    excerpt: "Looking at plots near Dholera SIR? Verify title, NA status, zoning, RERA registration and site access with this practical buyer checklist before you pay any booking.",
    read: "18 min read",
    img: plotsNearDholeraSIRVerificationImg,
    link: "/blog/plots-near-dholera-sir-verification-checklist",
  },
  {
    tag: "Investment Guide",
    date: "December 2026",
    title: "How to Judge Long Term Investment Plots Gujarat Buyers Can Hold with Patience",
    excerpt: "Considering long term investment plots Gujarat offers? Learn how to judge infrastructure progress, holding costs, risks and exit options before committing your savings.",
    read: "20 min read",
    img: longTermInvestmentPlotsGujaratImg,
    link: "/blog/long-term-investment-plots-gujarat-patient-buyer-guide",
  },
  {
    tag: "Investment Guide",
    date: "December 2026",
    title: "Your 2027 Watchlist of Dholera SIR Smart City Investment Milestones Before You Buy a Plot",
    excerpt: "Tracking Dholera SIR smart city investment? Use this watchlist of airport, Tata fab, utilities and corridor signals to judge a long-term plot purchase realistically.",
    read: "22 min read",
    img: dholeraSIR2027WatchlistImg,
    link: "/blog/dholera-sir-2027-investment-watchlist",
  },
  {
    tag: "Lifestyle & Investment",
    date: "December 2026",
    title: "What Owning Weekend Home Plots Near Ahmedabad Really Costs You Beyond the Plot Price",
    excerpt: "Planning weekend home plots near Ahmedabad? See budgets, build costs, upkeep, title checks and how to buy plots in Gujarat's gated layouts without costly surprises.",
    read: "20 min read",
    img: weekendHomeCostsImg,
    link: "/blog/weekend-home-plots-ahmedabad-ownership-costs",
  },
  {
    tag: "Legal Guide",
    date: "December 2026",
    title: "Clear Title Residential Plots Gujarat: 10 Legal Checks Every Buyer Must Make",
    excerpt: "Looking for clear title residential plots Gujarat? Check 7/12 records, NA orders, RERA, zoning and title reports before you buy plots near Dholera SIR or Ahmedabad.",
    read: "15 min read",
    img: clearTitlePlotsImg,
    link: "/blog/clear-title-residential-plots-gujarat",
  },
  {
    tag: "Industrial Corridor",
    date: "December 2026",
    title: "Delhi Mumbai Industrial Corridor Real Estate: How Dholera Became Gujarat's Most Watched Land Market",
    excerpt: "How Delhi Mumbai industrial corridor real estate is shaping Dholera: the airport, expressway, semiconductor fab and what they mean for plot buyers near Ahmedabad.",
    read: "14 min read",
    img: dmicRealEstateImg,
    link: "/blog/delhi-mumbai-industrial-corridor-real-estate-dholera",
  },
  {
    tag: "Buyer's Guide",
    date: "November 2026",
    title: "Plots in Lothal: Discover Residential Land Opportunities in Gujarat's Emerging Growth Region",
    excerpt: "Explore plots in Lothal with Anandam Properties. Discover residential land opportunities, heritage surroundings, regional connectivity and long-term investment potential.",
    read: "18 min read",
    img: plotsInLothalResidentialImg,
    link: "/blog/plots-in-lothal-residential-land-investment",
  },
  {
    tag: "Investment Guide",
    date: "November 2026",
    title: "Dholera SIR Investment Plots: Understanding the Future of Real Estate Investment in Gujarat",
    excerpt: "Understand Dholera SIR investment plots before you buy. Learn what Dholera Smart City plots offer, infrastructure updates, risks and verification steps.",
    read: "19 min read",
    img: dholeraSIRInvestmentPlotsGuideImg,
    link: "/blog/dholera-sir-investment-plots-understanding-future",
  },
  {
    tag: "Lifestyle & Investment",
    date: "November 2026",
    title: "Gated Community Plots Gujarat: Why Security, Privacy and Shared Amenities Are Redefining Residential Land Investment",
    excerpt: "Discover gated community plots Gujarat offers and why families prefer gated plotted developments. Learn what makes secure residential plots Gujarat worth considering.",
    read: "17 min read",
    img: gatedCommunityPlotsGujaratImg,
    link: "/blog/gated-community-plots-gujarat-security-amenities",
  },
  {
    tag: "Infrastructure Investment",
    date: "November 2026",
    title: "Lothal-Dholera Corridor Connectivity: How Infrastructure is Reshaping Gujarat's Real Estate Landscape",
    excerpt: "Understand Lothal-Dholera corridor connectivity, Dholera expressway, Delhi Mumbai industrial corridor and infrastructure shaping real estate value.",
    read: "20 min read",
    img: lothalDholeraCorridorConnectivityImg,
    link: "/blog/lothal-dholera-corridor-connectivity-infrastructure",
  },
  {
    tag: "Complete Guide",
    date: "November 2026",
    title: "Buy Plots in Gujarat: Complete Property Guide for Smart Investors",
    excerpt: "Planning to buy plots in Gujarat? Complete guide covering legal checks, land types, Dholera SIR, Lothal opportunities and long-term investment strategies.",
    read: "22 min read",
    img: buyPlotsGujaratCompleteGuideImg,
    link: "/blog/buy-plots-gujarat-complete-guide",
  },
  {
    tag: "Investment Guide",
    date: "November 2026",
    title: "Dholera SIR Investment Plots: What Smart Buyers Should Know Before Investing",
    excerpt: "Exploring Dholera SIR investment plots? Understand Dholera Smart City plots, infrastructure progress, risks and due diligence before you invest.",
    read: "18 min read",
    img: dholeraSIRInvestmentPlotsImg,
    link: "/blog/dholera-sir-investment-plots-guide",
  },
  {
    tag: "Buyer's Guide",
    date: "November 2026",
    title: "Plots in Lothal: A Buyer's Guide to Land Near Gujarat's Ancient Harappan Port",
    excerpt: "Looking at plots in Lothal? Explore residential plots near Lothal, heritage tourism, Lothal real estate investment potential and what to check first.",
    read: "16 min read",
    img: plotsInLothalImg,
    link: "/blog/plots-in-lothal-buyers-guide",
  },
  {
    tag: "Infrastructure Investment",
    date: "November 2026",
    title: "Dholera Expressway Property Investment: How Connectivity Shapes Land Value in Gujarat",
    excerpt: "Understand Dholera expressway property investment, airport links, Delhi Mumbai industrial corridor real estate and Lothal Dholera corridor plots before buying.",
    read: "17 min read",
    img: dholeraExpresswayImg,
    link: "/blog/dholera-expressway-property-investment-guide",
  },
  {
    tag: "Project Spotlight",
    date: "November 2026",
    title: "Anandam Exotica Lothal: A Gated Plotted Community With Clear Titles in Gujarat's Growth Corridor",
    excerpt: "Discover Anandam Exotica Lothal, a gated plotted development near Ahmedabad. Learn what clear title residential plots in Gujarat mean and what to verify.",
    read: "15 min read",
    img: anandamExoticaLothalImg,
    link: "/blog/anandam-exotica-lothal-gated-community",
  },
  {
    tag: "Buyer's Guide",
    date: "November 2026",
    title: "Buy Plots in Gujarat: A Practical Guide to Long-Term Investment and Weekend Home Land",
    excerpt: "Planning to buy plots in Gujarat? Learn how to choose long term investment plots Gujarat buyers trust, plus weekend home plots near Ahmedabad.",
    read: "20 min read",
    img: buyPlotsInGujaratImg,
    link: "/blog/buy-plots-in-gujarat-investment-guide",
  },
  {
    tag: "Investment Guide",
    date: "October 2026",
    title: "Dholera Smart City Plots: A Practical Investor's Guide to Gujarat's Fastest-Growing Corridor",
    excerpt: "Explore Dholera Smart City plots with Anandam Properties: premium gated plots of 60-106 sq mt, clear titles and ready infrastructure. Book your free site visit today.",
    read: "15 min read",
    img: dholeraSmartCityPlotsImg,
    link: "/blog/dholera-smart-city-plots",
  },
  {
    tag: "Buyer's Guide",
    date: "October 2026",
    title: "Plots Near Dholera International Airport: A Smart Buyer's Guide to Gujarat's Emerging Corridor",
    excerpt: "Looking for plots near Dholera international airport? Anandam Properties offers premium gated plots of 60-106 sq mt with clear titles. Book your free site visit today.",
    read: "14 min read",
    img: plotsNearDholeraAirportImg,
    link: "/blog/plots-near-dholera-international-airport",
  },
  {
    tag: "Lifestyle & Investment",
    date: "October 2026",
    title: "Weekend Home Plots Near Ahmedabad: Your Guide to a Peaceful Escape from City Life",
    excerpt: "Looking for weekend home plots near Ahmedabad? Explore the best locations, gated community benefits, design tips and a buyer's checklist before you invest in land.",
    read: "12 min read",
    img: weekendHomeGuideImg,
    link: "/blog/weekend-home-plots-ahmedabad-guide",
  },
  {
    tag: "Buyer's Guide",
    date: "October 2026",
    title: "Plotted Development Near Ahmedabad: How to Read a Layout Before You Invest",
    excerpt: "Learn how to read a layout plan before you buy. Plotted development near Ahmedabad explained: roads, phasing, gated community rules, Dholera plots and total costs.",
    read: "14 min read",
    img: plottedDevelopmentGuideImg,
    link: "/blog/plotted-development-near-ahmedabad-layout-guide",
  },
  {
    tag: "Infrastructure News",
    date: "September 2026",
    title: "STT GDC Dholera: ₹8,000–₹10,000 Crore Data Centre Investment Under Evaluation",
    excerpt: "STT GDC India is evaluating a ₹8,000–₹10,000 crore data centre investment in Dholera. Learn what this means for Dholera's technology ecosystem and real estate outlook.",
    read: "10 min read",
    img: sttGdcImg,
    link: "/blog/stt-gdc-dholera-data-centre",
  },
  {
    tag: "Infrastructure News",
    date: "September 2026",
    title: "Western Railway Issues ₹18,901.68 Crore EPC Tender for Sarkhej-Dholera Semi High-Speed Rail Line",
    excerpt: "Western Railway has issued an ₹18,901.68 crore EPC tender for the 109 km Sarkhej-Dholera semi-high-speed double railway line. Understand what this means for Dholera's connectivity.",
    read: "11 min read",
    img: railwayImg,
    link: "/blog/sarkhej-dholera-railway-epc-tender",
  },
  {
    tag: "Infrastructure Investment",
    date: "September 2026",
    title: "Dholera Expressway Property Investment: Why a Plotted Development Near Ahmedabad Deserves Long-Term Attention",
    excerpt: "Explore Dholera expressway property investment and plotted development near Ahmedabad. Learn how connectivity, Dholera SIR and Lothal may influence long-term land demand.",
    read: "12 min read",
    img: dholeraExpresswayImg,
    link: "/blog/dholera-expressway-property-investment",
  },
  {
    tag: "Smart City Development",
    date: "September 2026",
    title: "Dholera SIR Smart City Investment: Understanding Dholera SIR Investment Plots and Dholera Smart City Plots",
    excerpt: "Explore Dholera SIR smart city investment, Dholera SIR investment plots and Dholera Smart City plots with insights on infrastructure, DMIC and long-term potential.",
    read: "14 min read",
    img: dholeraSIRSmartCityImg,
    link: "/blog/dholera-sir-smart-city-investment",
  },
  {
    tag: "Heritage & Tourism",
    date: "September 2026",
    title: "Premium Plots Near UNESCO Heritage Site: Exploring Lothal, Dholera and Long-Term Investment Plots in Gujarat",
    excerpt: "Explore premium plots near UNESCO heritage site searches around Lothal and Dholera, NMHC development, Dholera SIR connectivity and long-term investment plots Gujarat.",
    read: "13 min read",
    img: premiumUNESCOPlotsImg,
    link: "/blog/premium-plots-near-unesco-heritage-site-lothal-dholera",
  },
  {
    tag: "Buyer's Guide",
    date: "August 2026",
    title: "Plots Near Dholera SIR: A Micro-Location Scorecard for Comparing Two Similar Properties",
    excerpt: "Comparing plots near Dholera SIR? Use this practical micro-location scorecard to assess access, surroundings, plot usability, documentation and future development.",
    read: "15 min read",
    img: microLocationImg,
    link: "/blog/micro-location-buying-guide-dholera",
  },
  {
    tag: "Market Insights",
    date: "August 2026",
    title: "Plots in Lothal: Why the Lothal-Dholera Corridor is the Next Growth Hub",
    excerpt: "Discover why plots in Lothal and the Lothal-Dholera corridor are emerging as smart investment choices with strong connectivity, heritage value, and future growth.",
    read: "12 min read",
    img: lothalCorridorImg,
    link: "/blog/lothal-dholera-corridor-growth-hub",
  },
  {
    tag: "Lifestyle & Investment",
    date: "July 2026",
    title: "Weekend Home Plots Near Ahmedabad: Why Families Are Choosing Lothal Over the Usual Getaway Spots",
    excerpt: "A quieter weekend option that doesn't involve hotel bookings — an actual piece of land you own, close enough to reach after work on a Friday.",
    read: "10 min read",
    img: weekendHomeImg,
    link: "/blog/weekend-home-plots-near-ahmedabad",
  },
  {
    tag: "Investment Guide",
    date: "June 2026",
    title: "Plots in Lothal: Why Investing Near Dholera SIR is a Smart Decision for the Future",
    excerpt: "Gujarat has become one of India's most attractive real estate destinations, with Dholera SIR and historic Lothal driving investor interest.",
    read: "8 min read",
    img: blogCardImg,
    link: "/blog/plots-in-lothal-near-dholera-sir",
  },
];

export default function BlogPage({ onNavigate }) {
  const navigate = onNavigate || ((path) => { window.history.pushState({}, "", path); window.dispatchEvent(new PopStateEvent("popstate")); });
  
  useEffect(() => {
    document.title = "Blog | Anandam Properties";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Read the latest insights and updates from Anandam Properties.");
    }
    
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", "Blog | Anandam Properties");
    }
    
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute("content", "Read the latest insights and updates from Anandam Properties.");
    }
  }, []);

  return (
    <div className="page-shell">

      <section className="page-hero blog-hero--full page-hero--no-overlay">
        <div
          className="page-hero__backdrop"
          style={{ backgroundImage: `url(${blogHeroImg})`, backgroundPosition: "center center" }}
        >
          <img src={blogHeroImg} alt="" className="page-hero__mobile-img" draggable="false" loading="eager" fetchpriority="high" />
        </div>
        <a href="/" className="page-hero__logo" aria-label="Anandam Properties — Home" onClick={(e) => { e.preventDefault(); navigate("/"); }}>
          <img src={logoImg} alt="Anandam Properties" />
        </a>
        <CallNowBtn />
      </section>

      <main className="page-main">

        {/* Header */}
        <section className="page-section blog-section-header">
          <div className="blog-section-header__left">
            <span className="section-label">Latest Articles</span>
            <h2 className="blog-section-header__title">Insights on Dholera</h2>
            <p className="blog-section__sub">In-depth coverage of Dholera's infrastructure, investment climate, and real estate opportunities.</p>
          </div>
          <div className="blog-section-header__right">
            <div className="blog-section-header__stat">
              <span className="blog-section-header__stat-num">27</span>
              <span className="blog-section-header__stat-label">Articles</span>
            </div>
            <div className="blog-section-header__stat">
              <span className="blog-section-header__stat-num">2026</span>
              <span className="blog-section-header__stat-label">Latest Year</span>
            </div>
            <div className="blog-section-header__stat">
              <span className="blog-section-header__stat-num">22</span>
              <span className="blog-section-header__stat-label">Min Read</span>
            </div>
          </div>
        </section>

        {/* 3-col card grid */}
        <section className="page-section blog-grid-section">
          <div className="blog-grid">
            {BLOGS.map((blog, i) => (
              blog.link ? (
                <a
                  key={i}
                  href={blog.link}
                  className="blog-card"
                  style={{ textDecoration: 'none' }}
                  onClick={(e) => { e.preventDefault(); navigate(blog.link); }}
                >
                  <div className="blog-card__img-wrap">
                    <img src={blog.img} alt={blog.title} className="blog-card__img" loading="lazy" />
                  </div>
                  <div className="blog-card__body">
                    <h3 className="blog-card__title">{blog.title}</h3>
                  </div>
                </a>
              ) : (
                <article
                  key={i}
                  className="blog-card"
                  onClick={() => navigate("/contact-us")}
                >
                  <div className="blog-card__img-wrap">
                    <img src={blog.img} alt={blog.title} className="blog-card__img" loading="lazy" />
                  </div>
                  <div className="blog-card__body">
                    <h3 className="blog-card__title">{blog.title}</h3>
                  </div>
                </article>
              )
            ))}
          </div>
        </section>

        {/* CTA Band */}
        <section className="page-section page-section--fullwidth">
          <div className="blog-cta-band">
            <div className="blog-cta-band__left">
              <span className="section-label" style={{ color: "#e8d09a" }}>Get In Touch</span>
              <h3 className="blog-cta-band__title">Ready to explore a plot in Dholera?</h3>
              <p className="blog-cta-band__copy">Speak with our team for location walkthroughs, pricing guidance, and a clear picture of what the Dholera opportunity looks like for you.</p>
            </div>
            <div className="blog-cta-band__right">
              <button className="gold-btn" onClick={() => navigate("/contact-us")}>
                Talk to Our Team
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
              <button className="blog-cta-band__wa" onClick={() => window.open("https://wa.me/916384800001", "_blank")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.555 4.116 1.524 5.847L.057 23.882l6.197-1.624A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.79 9.79 0 01-5.001-1.373l-.359-.213-3.718.975.992-3.618-.234-.372A9.787 9.787 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/>
                </svg>
                WhatsApp Us
              </button>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
