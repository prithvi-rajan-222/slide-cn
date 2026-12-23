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
import { cn } from "@/lib/utils";

import { customersTitle, testimonial } from "../data";
import { customerLogos } from "../parts/logos";
import { slidePadding } from "../parts/pitch-slide";
import { display } from "../theme";

export function CustomersSlideContent() {
	return (
		<VerticalSplit ratio={0.68} className={cn("gap-10", slidePadding)}>
			<VerticalSplitTop className="flex items-center">
				<Quote size="lg">
					<QuoteContent className={cn(display, "max-w-[36ch] leading-[1.15]")}>
						{testimonial.quote}
					</QuoteContent>
					<QuoteAuthor>
						<Avatar>
							<AvatarFallback className="bg-primary text-[0.9em] font-semibold text-primary-foreground">
								{testimonial.initials}
							</AvatarFallback>
						</Avatar>
						<QuoteName>{testimonial.name}</QuoteName>
						<QuoteRole>{testimonial.role}</QuoteRole>
					</QuoteAuthor>
				</Quote>
			</VerticalSplitTop>
			<VerticalSplitBottom className="flex items-center border-t border-foreground/25 pt-8">
				<LogoCloud tone="mono" className="text-foreground/80 [--logo-cloud-columns:2] [--logo-height:--spacing(6)] @3xl/slide:[--logo-cloud-columns:3] @3xl/slide:[--logo-height:--spacing(8)] @5xl/slide:[--logo-cloud-columns:6]">
					<LogoCloudTitle className="text-left">{customersTitle}</LogoCloudTitle>
					<LogoCloudList>
						{customerLogos.map(({ name, Logo }) => (
							<LogoCloudItem key={name}>
								<Logo />
							</LogoCloudItem>
						))}
					</LogoCloudList>
				</LogoCloud>
			</VerticalSplitBottom>
		</VerticalSplit>
	);
}
