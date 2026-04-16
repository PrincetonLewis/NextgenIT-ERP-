const path = require('path');
const Datastore = require('nedb-promises');
const fs = require('fs');

const dataDir = path.join(__dirname, 'data');
if(!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

const users = Datastore.create({ filename: path.join(dataDir,'users.db'), autoload: true });
const products = Datastore.create({ filename: path.join(dataDir,'products.db'), autoload: true });
const carts = Datastore.create({ filename: path.join(dataDir,'carts.db'), autoload: true });
const cart_items = Datastore.create({ filename: path.join(dataDir,'cart_items.db'), autoload: true });
const orders = Datastore.create({ filename: path.join(dataDir,'orders.db'), autoload: true });
const order_items = Datastore.create({ filename: path.join(dataDir,'order_items.db'), autoload: true });
const payments = Datastore.create({ filename: path.join(dataDir,'payments.db'), autoload: true });
const deals = Datastore.create({ filename: path.join(dataDir,'deals.db'), autoload: true });
const deal_stages = Datastore.create({ filename: path.join(dataDir,'deal_stages.db'), autoload: true });
const deal_activities = Datastore.create({ filename: path.join(dataDir,'deal_activities.db'), autoload: true });
const contacts = Datastore.create({ filename: path.join(dataDir,'contacts.db'), autoload: true });
const companies = Datastore.create({ filename: path.join(dataDir,'companies.db'), autoload: true });

async function init(){
  const count = await products.count({});
  if(count === 0){
    const items = [
      ['inventory-optimization','Inventory Optimization','Automated inventory tracking with reorder alerts.',220000,100],
      ['sales-forecasting','Sales Forecasting','Predict sales and pipeline revenue with AI-driven forecasts.',185000,75],
      ['order-management','Order Management','Streamline order capture, fulfillment and delivery updates.',175000,90],
      ['financial-reports','Financial Reports','Generate consolidated finance dashboards and audit-ready reports.',240000,45],
      ['crm-automation','CRM Automation','Track customer interactions, leads and account relationships.',195000,80],
      ['purchase-requisitions','Purchase Requisitions','Manage supplier requests, approvals and purchase orders.',210000,60],
      ['project-tracking','Project Tracking','Monitor project progress, budgets and milestones in real time.',260000,30],
      ['vendor-portal','Vendor Portal','Collaborate with suppliers through a secure vendor portal.',170000,50],
      ['invoice-processing','Invoice Processing','Automate invoice creation, approvals and payment reminders.',155000,120],
      ['performance-analytics','Performance Analytics','Measure KPIs, revenue drivers and business performance metrics.',230000,40]
    ];
    const docs = items.map(f=>({ slug:f[0], name:f[1], description:f[2], price:f[3], stock:f[4], created_at: new Date() }));
    await products.insert(docs);
  }

  // Seed deal stages
  const stageCount = await deal_stages.count({});
  if(stageCount === 0){
    const stages = [
      { name: 'Lead', order: 1, created_at: new Date() },
      { name: 'Qualified', order: 2, created_at: new Date() },
      { name: 'Proposal', order: 3, created_at: new Date() },
      { name: 'Won', order: 4, created_at: new Date() },
      { name: 'Lost', order: 5, created_at: new Date() }
    ];
    await deal_stages.insert(stages);
  }

  // Seed sample contacts and companies
  const contactCount = await contacts.count({});
  if(contactCount === 0){
    const sampleContacts = [
      { name: 'John Doe', email: 'john@abc.com', phone: '1234567890', company_id: '1', created_at: new Date() },
      { name: 'Jane Smith', email: 'jane@xyz.com', phone: '0987654321', company_id: '2', created_at: new Date() }
    ];
    await contacts.insert(sampleContacts);
  }

  const companyCount = await companies.count({});
  if(companyCount === 0){
    const sampleCompanies = [
      { name: 'ABC Corp', industry: 'Technology', created_at: new Date() },
      { name: 'XYZ Ltd', industry: 'Consulting', created_at: new Date() }
    ];
    await companies.insert(sampleCompanies);
  }
}

module.exports = { init, users, products, carts, cart_items, orders, order_items, payments, deals, deal_stages, deal_activities, contacts, companies };
