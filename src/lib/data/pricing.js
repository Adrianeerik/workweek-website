// Pricing page content. Edit plans and FAQs here — the page renders whatever is in these arrays.
// When you change a price, change its `amount` too (Google reads that one).
import { email, mailto } from '#lib/site.js';

// Shown once under the cards, and counted as part of every plan.
export const included = [
	'Custom design, made for your brand',
	'Works well on phones, tablets and desktops',
	'Contact and inquiry forms',
	'Set up for Google: page titles, descriptions and a sitemap',
	'Secure HTTPS',
	'A report on how your site is doing, every month'
];

export const plans = [
	{
		name: 'Starter',
		price: '₱1,999/month',
		amount: 1999, // PHP per month, used in the page's structured data
		save: 'Save up to ₱12,000 in your first year',
		bestFor: 'For a business that needs a proper website to send people to.',
		features: ['A landing page built to bring in inquiries', 'One custom domain', 'Basic strategy and positioning']
	},
	{
		name: 'Online Store',
		price: '₱3,499/month',
		amount: 3499,
		save: 'Save up to ₱12,000 in your first year',
		bestFor: 'For a business that’s ready to take orders and payments online.',
		features: ['An online store with PayMongo checkout', 'Up to 2 domains', 'Basic strategy and positioning']
	},
	{
		name: 'Growth',
		price: '₱4,499/month',
		amount: 4499,
		save: 'Save up to ₱18,000 in your first year',
		bestFor: 'For a business running ads, or selling more than one product line.',
		features: ['A sales funnel across several connected websites', 'Up to 3 domains', 'Advanced strategy and positioning']
	}
];

// Not priced on the page: quoted when a client asks.
export const addons = ['Extra pages', 'Online booking', 'A second language', 'Copywriting', 'Logo and brand kit', 'Extra edit hours'];

const mail = `<a href="${mailto}">${email}</a>`;

// `answer` is trusted HTML (rendered with {@html}).
export const faqs = [
	{
		question: 'Why should I get a website?',
		answer: 'A website is a platform for your business that can be tailored exactly how you want your audience to see you. It also increases credibility towards your brand when people look up your brand online.'
	},
	{
		question: 'What is the cashback/referral program?',
		answer: `We’re giving back up to 1 free month on any plan for every successful referral. Please contact us for further details at ${mail}.`
	},
	{
		question: 'Is the price negotiable?',
		answer: `Yes. Please contact us at ${mail} for more information.`
	},
	{
		question: 'How long before a website is published?',
		answer: 'Websites usually take 2-6 weeks depending on complexity, but it ultimately depends on the line of communication with the client.'
	},
	{
		question: 'What’s the reasoning behind the price point?',
		answer: 'We want to assist fellow small businesses in the Philippines by helping them create their own platform in various fields.<br /><br />We’re getting help in return by slowly creating a more robust portfolio for our future clients.'
	},
	{
		question: 'What counts as a small business?',
		answer: 'A small business would have the following:<br /><br />Less than three (3) years of active work in the business, and no more than ten (10) employees in the company.'
	},
	{
		question: 'Why help businesses in the Philippines?',
		answer: 'We’re aiming to create an ecosystem of powerful, modern websites for Filipinos to raise the national standard of websites, and to help SMEs have an advantage over their competition.'
	}
];
