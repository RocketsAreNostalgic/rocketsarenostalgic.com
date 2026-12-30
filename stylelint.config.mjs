export default {
	extends: ['stylelint-config-standard'],
	rules: {
		'custom-property-pattern': null,
		'selector-class-pattern': null,
		'no-descending-specificity': null,
		'value-keyword-case': [
			'lower',
			{ ignoreProperties: ['--ran-font-sans', '--ran-font-mono'] },
		],
	},
};
