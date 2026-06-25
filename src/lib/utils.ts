type DateStyle = Intl.DateTimeFormatOptions['dateStyle'];

export function formatDate(
	date: string | undefined,
	dateStyle: DateStyle = 'medium',
	locales = 'en'
): string {
	if (!date) return 'misformed date or no date';

	// Safari is mad about dashes in the date
	const dateToFormat = new Date(date.replaceAll('-', '/'));
	if (Number.isNaN(dateToFormat.getTime())) return 'misformed date or no date';

	const dateFormatter = new Intl.DateTimeFormat(locales, { dateStyle });
	return dateFormatter.format(dateToFormat);
}
