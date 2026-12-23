<script>
	import Seo from '#lib/components/Seo.svelte';
	import Banner from '#lib/components/Banner.svelte';
	import Section from '#lib/components/Section.svelte';
	import PricingCard from '#lib/components/PricingCard.svelte';
	import ContactSplit from '#lib/components/ContactSplit.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import Button from '#lib/components/Button.svelte';
	import { plans, included, addons, faqs } from '#lib/data/pricing.js';
	import { email, mailto, calendly, siteUrl } from '#lib/site.js';
	import { ids, plainText } from '#lib/schema.js';

	// "Online Store · ₱3,499/month": what the plan picker shows and the email includes.
	const custom = 'Custom project (quote)';
	const labels = [...plans.map((p) => `${p.name} · ${p.price}`), custom];
	let plan = $state('');

	// Structured data: the service with one monthly Offer per plan, and the FAQ.
	const url = `${siteUrl}/pricing`;
	const schema = [
		{
			'@type': 'Service',
			'@id': `${url}#service`,
			name: 'Website design and development',
			serviceType: 'Web design',
			provider: { '@id': ids.organization },
			areaServed: { '@type': 'Country', name: 'Philippines' },
			offers: plans.map((p) => ({
				'@type': 'Offer',
				name: `${p.name} plan`,
				description: `${p.bestFor} Includes: ${[...p.features, ...included].join(', ')}.`,
				url: `${url}#inquire`,
				price: p.amount,
				priceCurrency: 'PHP',
				priceSpecification: {
					'@type': 'UnitPriceSpecification',
					price: p.amount,
					priceCurrency: 'PHP',
					unitText: 'MONTH',
					referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' }
				},
				availability: 'https://schema.org/InStock',
				seller: { '@id': ids.organization }
			}))
		},
		{
			'@type': 'FAQPage',
			'@id': `${url}#faq`,
			isPartOf: { '@id': ids.page(url) },
			mainEntity: faqs.map((f) => ({
				'@type': 'Question',
				name: f.question,
				acceptedAnswer: { '@type': 'Answer', text: plainText(f.answer) }
			}))
		}
	];
</script>

<Seo
	title="Pricing & Plans | Workweek Web Design"
	description="Website plans from ₱1,999/month: Starter, Online Store and Growth. Custom design, forms and monthly reports in every plan. Bigger projects quoted."
	name="Pricing"
	{schema}
/>

<Banner>Monthly plans for businesses in the Philippines 🇵🇭</Banner>

<Section pad="sm">
	<div class="plans">
		<div>
			<h1>Plans &amp; pricing</h1>
			<p>Three monthly plans. We design, build and look after the site, and you pay one flat fee.</p>
			<p class="hint">Pick one and tell us about your business. We’ll reply with next steps.</p>
		</div>
		{#each plans as p, i}<PricingCard {...p} href="#inquire" onselect={() => (plan = labels[i])} />{/each}
	</div>
</Section>

<Section pad="sm">
	<div class="extras">
		<div>
			<h2>Every plan includes</h2>
			<ul>{#each included as item}<li>{item}</li>{/each}</ul>
		</div>
		<div>
			<h2>Add-ons</h2>
			<p>Need something extra? We’ll price it when you ask.</p>
			<ul>{#each addons as item}<li>{item}</li>{/each}</ul>
		</div>
		<div class="custom">
			<h2>Something bigger?</h2>
			<p>Client portals, multilingual sites, bigger stores, or a business outside the Philippines. We’ll scope it with you and send a fixed quote.</p>
			<Button href="#inquire" onclick={() => (plan = custom)} small>Ask for a quote</Button>
		</div>
	</div>
</Section>

<Section max={720}>
	<h2>Frequently Asked Questions</h2>
	<Faq items={faqs} />
</Section>

<div id="inquire">
	<ContactSplit
		heading="Tell us about your project"
		text="Pick a plan, or leave it on “Not sure yet”. Tell us a bit about your business and we’ll get back to you.<br /><br />Or email us at:"
		links={[{ href: mailto, label: email }]}
		note="Prefer to talk it through?"
		cta={{ href: calendly, label: 'Schedule a call' }}
		submit="Send inquiry"
		plans={labels}
		bind:plan
	/>
</div>

<style>
	.plans {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 16px;
		margin-inline: -2rem; /* original used a 6rem gutter here instead of 8rem */
	}
	h1,
	h2 {
		margin: 0 0 1rem;
		font-size: 36px;
		font-weight: 400;
		line-height: 1.2;
	}
	h2 {
		margin-bottom: 1.5rem;
	}
	.extras {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 3rem;
	}
	.extras h2 {
		font-size: 24px;
	}
	.extras p {
		color: var(--text-soft);
		font-size: 16px;
	}
	.extras ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.extras li {
		padding: 0.75rem 0;
		border-top: 1px solid color-mix(in srgb, var(--text) 25%, transparent);
		font-size: 16px;
	}
	.custom {
		align-self: start;
		padding: 1.5rem;
		background: var(--surface-2);
	}
	.hint {
		color: var(--leaf);
		font-size: 16px;
		font-weight: 500;
	}

	@media (max-width: 991px) {
		.extras {
			grid-template-columns: 1fr;
			gap: 2.5rem;
		}
		.plans {
			grid-template-columns: repeat(3, 1fr);
			margin-inline: 0;
		}
		.plans > div {
			grid-column: 1 / -1;
		}
	}
	@media (max-width: 767px) {
		.plans {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 479px) {
		.plans {
			margin-inline: calc(1.5rem - var(--gutter));
		}
	}
</style>
