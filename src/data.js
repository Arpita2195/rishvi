export const site = 'https://rishvi.co.uk'
export const up = site + '/wp-content/uploads/'
const LOCAL_UPLOADS = {
  'rishvi-3d-tile-1.webp': '/uploads/rishvi-3d-tile.png',
  'HyperStock-CircleLogo-min-1.png.webp': '/uploads/hyperstock-circle.png',
  'Linnworkscustom-CircleLogo-min.png.webp': '/uploads/linnworkscustom-circle.png',
  'Logo-icon-01-01-1-e1769172594375.png.webp': '/uploads/effective-accountancy.png',
  '2024/08/Linnworks-Certified-Partner-Certificate-340x240-1.png.webp': '/uploads/linnworks-certificate.png',
  '9138d2_05c1b6701b7b4277a30a1bfc8b2ce527mv2-1.webp': '/uploads/iso-27001.jpg',
  'CMMI-3-scaled.webp': '/uploads/cmmi-level-3.jpg',
  'white-certified-partner-logo-1536x1536-1.png.webp': '/uploads/linnworks-certified-shield.png',
  'odoo_learning_partner_rgb.png.webp': '/uploads/odoo-learning-partner.png',
  'Rishvi-Logo-Horizontal-White-scaled.png.webp': '/uploads/rishvi-logo-white.png',
  'images.png.webp': '/uploads/tech-html.png',
  'CSS3_logo_and_wordmark.svg': '/uploads/tech-css.png',
  'image-4-1.png.webp': '/uploads/tech-js.png',
  'react_original_wordmark_logo_icon_146375.png.webp': '/uploads/tech-react.png',
  'bootstrap-original-wordmark.png.webp': '/uploads/tech-bootstrap.png',
  'angular.png.webp': '/uploads/tech-angular.png',
  'Csharp_Logo.png.webp': '/uploads/tech-csharp.png',
  'twitter_thumb_201604_node.png.webp': '/uploads/tech-node.png',
  'PHP-logo.svg': '/uploads/tech-php.png',
  'Python-Symbol-scaled.png.webp': '/uploads/tech-python.png',
  'java-4-logo.svg': '/uploads/tech-java.png',
  'wordpress-logo-wordpress-icon-transparent-free-png.webp': '/uploads/tech-wordpress.png',
  '672dfced5422c158fb5a6002_mysql-logo.png.webp': '/uploads/tech-mysql.png',
  'mongodb_thumbnail.png.webp': '/uploads/tech-mongodb.png',
  'images-1.png.webp': '/uploads/tech-mariadb.png',
  'app-115003783005.png.webp': '/uploads/tech-mssql.png',
}
export const imgUrl = f => LOCAL_UPLOADS[f] || up + f
const p = s => s.split(';').map(x => x.split('|'))
export const menu = [
  ['About Us','/about-us/',p('Career|/career/;Linnworks Developer Services|/linnworks-developer-services/;Hire Developer|/hire-developer/')],
  ['Linnworks','/linnworks/',p('Macros|/linnworks/macros/;Custom Scripts|/linnworks/custom-scripts/;Shipping Integrations|/linnworks/shipping-integrations/;On Screen Automation|/linnworks/on-screen-automation/;Channel Integrations|/linnworks/channel-integrations/;Customization Apps|/linnworks/customization-apps/;HyperStock Inventory Management|/linnworks/hyperstock-inventory-management/;Revolutionizing Inventory Management|/linnworks/revolutionizing-inventory-management/;HyperLook For Linnworks|/linnworks/hyperlook-for-linnworks/;Amazon Custom Information to Notes|/linnworks/amazon-custom-information-to-notes/;Convert Channel Notes to External Notes|/linnworks/convert-channel-notes-to-external-notes/;Active Ants Fulfilment|/linnworks/active-ants-fulfilment/;Hyper POS for Linnworks|/linnworks/hyper-pos-for-linnworks/;Linnworks Efficiency Audit|/linnworks-efficiency-audit/;Linnworks Optimisation Services|/linnworks-optimisation-services/;Linnworks Automation & Rules Engine|/linnworks-automation-rules-engine/;Linnworks API integration|/linnworks-api-integration/;Hyperstock AI (HAI)|/linnworks/hyperstock-ai-hai/;Linnworks AI Agent|/linnworks/linnworks-ai-agent/;Linnworks MCP Server|/linnworks/linnworks-mcp-server/')],
  ['Website Development','/website-development/',p('Shopify Development|/shopify-development/;Magento Services|/magento-services/;WooCommerce Development|/woocommerce-development/;BigCommerce|/bigcommerce/;WordPress Development|/wordpress-development/')],
  ['Services','/services/',p('Power Automate|/power-automate/;Software Development|/software-development/;Digital Marketing|/digital-marketing/;Virtual Services|/virtual-services/;Multichannel Solutions|/multichannel-solutions/')],
  ['Odoo Partner','/odoo-partner/'],['Contact Us','/contact-us/'],
  ['E-Invoicing','/uae-e-invoicing/',[['UAE E-Invoicing','/uae-e-invoicing/'],['UK E-Invoicing','https://ukeinvoice.co.uk/']]]
]
export const network = [['Rishvi Hyper Commerce',site,'rishvi-3d-tile-1.webp'],['Hyperstock','https://hyperstock.app/','HyperStock-CircleLogo-min-1.png.webp'],['Linnworks Custom','https://linnworkscustom.com/','Linnworkscustom-CircleLogo-min.png.webp'],['Effective Accountancy','https://effectiveaccountancy.com/','Logo-icon-01-01-1-e1769172594375.png.webp']]
export const services = [
  ['linnworks','Linnworks','Linnworks automates and integrates your multichannel sales and inventory management seamlessly.','Explore our Linnworks Services','/linnworks/'],
  ['power-platform','Odoo ERP Solutions','Implement and optimize Odoo ERP to streamline operations, finance, sales, and inventory in one system.','Discover Odoo ERP Solutions','/odoo-partner/'],
  ['digital-marketing','Digital Marketing',"Boost your brand's online presence and drive growth with expert digital marketing strategies.",'Learn About Digital Marketing','/digital-marketing/'],
  ['software-development-services','Software Development','Transform your ideas into reality with innovative and custom software development solutions.','Explore Software Development','/software-development/'],
  ['business-consultant','Business Consultation','Empowering your business with expert advice and strategic insights for sustainable growth.','Get Expert Business Consultation','/business-consultation/'],
  ['website-development','Website Development','Creating custom, responsive websites that enhance user experience and elevate your online presence.','Discover Website Development','/website-development/']
]
export const clients = 'Divchi-logo.webp Sole_Bliss_Web_Logo.webp 2024/11/20241107-095804.png.webp 2024/11/20241107-095817.png.webp 2024/11/20241107-095822.png.webp 2024/11/20241107-095828.png.webp thumbnail_image001-2-1.png.webp thumbnail_image001-3.jpg.webp DR-logo-signature-dd.png.webp ask-logo-light_9828265a-2a50-4bc8-9f23-801b00246360-1.png.webp image_png.webp png-logo-0B051D.avif LGG_Logo.avif ffl-logo-smaller-120x91-1.png.webp AutoArt-Small.jpeg.webp OrangeLogo_y.svg images-2.webp sweetzy123.webp logo.svg janan.webp amrita-logo.svg logo-1.svg logox2_456x173.webp header-logo.webp stomp-logo_644df359-a920-4c8b-87f7-f9a8c15d88ed.webp CRAZY_ABOUT_COLLECTIBLES_3-1.webp njv-logo.webp'.split(' ')
export const stats = [[630,'','Project Completed'],[28,'','IT Specialist'],[550,'+','Happy Clients'],[650,'+','Smart Solution']]
export const faqs = [
  ['What services does Rishvi Ltd provide as a certified Linnworks customization partner?','Rishvi Ltd: As a certified Linnworks customization partner, Rishvi Ltd offers a range of services including custom workflows, SQL custom scripts, macros, shipping integrations, and more. Our expertise spans over 13 years, during which we’ve developed tailored solutions to meet the diverse needs of Linnworks users.'],
  ['Can Rishvi Ltd assist with SQL custom scripts for Linnworks?','Rishvi Ltd: Absolutely! We’ve developed over 850 SQL custom scripts for Linnworks users to generate customized reports, analyze data, and make informed business decisions. Our scripts are tailored to your specific reporting needs and designed to provide actionable insights to drive growth and efficiency.'],
  ["What advantages do Rishvi Ltd's shipping integrations offer for Linnworks users?",'Rishvi Ltd: Our shipping integrations enable Linnworks users to generate shipping labels directly from the Linnworks interface without any manual work. We’ve developed more than 5 shipping integrations, allowing users to streamline the entire shipping process, from label creation to tracking details update, and achieve automation and efficiency in their operations.']
]
export const quotes = [
  ['CASE CHIMP LTD','I struggled to find someone to create us a Macro for linnworks and was considering paying for Linnworks to do it, but they are very very expensive.\nWe have used Rishvi to create 2 x Linnworks Macros now and they have done great work at a good price. Highly Recommended.'],
  ['P Rai','Have used Vinod and his team on many occasions and i have been very satisfied every time. They take their time understanding the issue related to Linnworks and marketplaces and come up with bespoke solutions that work saving you a lot of time and effort. Kudos.'],
  ['JP Fahy','Vinod and the team have delivered some great solutions for our Linnworks setup - features that Linnworks themselves don\'t offer. Project timelines we were quoted proved to be a little ambitious, but the development work has been solid and to-spec. Many thanks!'],
  ['Nick Harmston','Vinod and his team are absolute geniuses when it comes to assisting me with Linnworks and other computer based tasks. From original brief to implementation and the after care service, Vinod ensures things are working smoothly.'],
  ['Navik','I get a lot of enquiries from SME and some from enterprises, who would like to expand their business but do not have the time, expertise or resources to scale up their operations. Often their operations are quite complex, I have always referrred them to Rishvi LTD and not one customer has been let down'],
  ['Jay Burgess',"Rishvi Ltd has delivered a fully functional macro. They've conducted a few rounds of iterations to fix minor issues, but the project has been completed on time despite the tight deadline. Moreover, the team has demonstrated responsiveness, and excellent communication."]
]
export const tech = {
  Frontend: p('HTML|images.png.webp;CSS|CSS3_logo_and_wordmark.svg;JavaScript|image-4-1.png.webp;React|react_original_wordmark_logo_icon_146375.png.webp;Bootstrap|bootstrap-original-wordmark.png.webp;Angular JS|angular.png.webp'),
  Backend: p('c#|Csharp_Logo.png.webp;Node JS|twitter_thumb_201604_node.png.webp;PHP|PHP-logo.svg;Python|Python-Symbol-scaled.png.webp;java|java-4-logo.svg;wordpress|wordpress-logo-wordpress-icon-transparent-free-png.webp'),
  Database: p('MySQL|672dfced5422c158fb5a6002_mysql-logo.png.webp;MongoDB|mongodb_thumbnail.png.webp;MariaDB|images-1.png.webp;Microsoft SQL Server|app-115003783005.png.webp')
}
export const news = [
  ['Linnworks Health Check: A Practical Checklist','A practical Linnworks health check you can run in an hour: listings, orders, rules, shipping, data, apps and access, with a worked example and next steps.','linnworks-health-check-a-practical-checklist'],
  ['Marketplace Expansion: What to Review Before Adding Another Channel','Adding a marketplace in Linnworks? What to review first: margin after fees, product data, integration, rules, despatch and stock, with a worked example.','marketplace-expansion-what-to-review-before-adding-another-channel'],
  ['Building Management Reporting Around Linnworks Data','Monthly pack built by hand from exports? How to build management reporting on Linnworks data: margin by channel, stock health and figures you can trust.','building-management-reporting-around-linnworks-data']
]
export const products = [
  {
    id: 'hypership-ai',
    title: 'HyperShip AI',
    tag: 'Logistics AI',
    description:
      'AI-powered shipping and packaging optimisation to improve shipping efficiency and reduce operational costs.',
    href: '/docs/hypership-ai-user-manual-for-linnworks/',
    gradient: 'linear-gradient(128deg, #3a72c8 0%, #4a79d1 48%, #6e5ec7 100%)',
    glow: 'rgba(58, 114, 200, 0.36)',
  },
  {
    id: 'hyperstock-ai',
    title: 'HyperStock AI',
    tag: 'Inventory Copilot',
    description:
      'An AI-powered inventory assistant that helps businesses understand stock, orders and inventory data.',
    href: '/linnworks/hyperstock-ai-hai/',
    gradient: 'linear-gradient(128deg, #4a79d1 0%, #6e5ec7 48%, #8c56c2 100%)',
    glow: 'rgba(110, 94, 199, 0.36)',
  },
  {
    id: 'hyper-pos',
    title: 'Hyper POS',
    tag: 'Omnichannel Retail',
    description:
      'A smart point-of-sale solution that connects retail operations with inventory and order management.',
    href: '/linnworks/hyper-pos-for-linnworks/',
    gradient: 'linear-gradient(128deg, #6e5ec7 0%, #8c56c2 50%, #9d52bd 100%)',
    glow: 'rgba(140, 86, 194, 0.36)',
  },
  {
    id: 'hyperstock-inventory',
    title: 'HyperStock Inventory Management',
    tag: 'Warehouse Suite',
    description:
      'Simplify warehouse operations with smart inventory tracking, stock management and scanning capabilities.',
    href: '/linnworks/hyperstock-inventory-management/',
    gradient: 'linear-gradient(128deg, #3a72c8 0%, #4a79d1 52%, #6e5ec7 100%)',
    glow: 'rgba(74, 121, 209, 0.36)',
  },
  {
    id: 'hyperlook',
    title: 'HyperLook for Linnworks',
    tag: 'Revenue BI',
    description:
      'Get meaningful business insights through sales analytics, revenue tracking and operational reporting.',
    href: '/linnworks/hyperlook-for-linnworks/',
    gradient: 'linear-gradient(128deg, #4a79d1 0%, #6e5ec7 44%, #9d52bd 100%)',
    glow: 'rgba(110, 94, 199, 0.36)',
  },
  {
    id: 'linnworks-ai-agent',
    title: 'Linnworks AI Agent',
    tag: 'Autonomous Ops',
    description:
      'AI-powered operational assistance for inventory monitoring, order management and business workflows.',
    href: '/linnworks/linnworks-ai-agent/',
    gradient: 'linear-gradient(128deg, #3a72c8 0%, #6e5ec7 54%, #8c56c2 100%)',
    glow: 'rgba(110, 94, 199, 0.36)',
  },
]
