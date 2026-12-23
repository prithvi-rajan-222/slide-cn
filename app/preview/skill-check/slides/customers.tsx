"use client";

import { Anchor, Hexagon, Mountain, Rocket } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
	LogoCloud,
	LogoCloudItem,
	LogoCloudList,
	LogoCloudTitle,
} from "@/components/ui/slide-cn/logo-cloud";
import {
	Quote,
	QuoteAuthor,
	QuoteContent,
	QuoteName,
	QuoteRole,
} from "@/components/ui/slide-cn/quote";
import {
	VerticalSplit,
	VerticalSplitBottom,
	VerticalSplitTop,
} from "@/components/ui/slide-cn/vertical-split";

// Placeholder data: replace before presenting
const testimonial = {
	text: "Our CI bill dropped by a third the week we turned the cache on.",
	name: "Ada Park",
	initials: "AP",
	role: "Staff Engineer, Acme",
};

// Placeholder data: replace before presenting
const customers = [
	{ name: "Acme", icon: Rocket },
	{ name: "Contoso", icon: Mountain },
	{ name: "Fabrikam", icon: Anchor },
	{ name: "Initech", icon: Hexagon },
];

export function CustomersSlide() {
	return (
		<VerticalSplit ratio={0.62} className="gap-8 p-8 @3xl/slide:p-12">
			<VerticalSplitTop className="flex items-center justify-center">
				<Quote size="lg" align="center">
					<QuoteContent>{testimonial.text}</QuoteContent>
					<QuoteAuthor>
						<Avatar>
							<AvatarFallback className="text-lg">{testimonial.initials}</AvatarFallback>
						</Avatar>
						<QuoteName>{testimonial.name}</QuoteName>
						<QuoteRole>{testimonial.role}</QuoteRole>
					</QuoteAuthor>
				</Quote>
			</VerticalSplitTop>
			<VerticalSplitBottom className="flex items-center justify-center">
				<LogoCloud tone="mono" className="w-full max-w-5xl">
					<LogoCloudTitle>Shipping with Northwind Build</LogoCloudTitle>
					<LogoCloudList>
						{customers.map((customer) => (
							<LogoCloudItem key={customer.name}>
								<customer.icon aria-hidden /> {customer.name}
							</LogoCloudItem>
						))}
					</LogoCloudList>
				</LogoCloud>
			</VerticalSplitBottom>
		</VerticalSplit>
	);
}
