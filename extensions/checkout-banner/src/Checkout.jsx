import {
  reactExtension,
  Banner,
  useApi,
  useTranslate,
  useMetafield,
} from '@shopify/ui-extensions-react/checkout';

export default reactExtension(
  'purchase.checkout.block.render',
  () => <Extension />,
);

function Extension() {
  const translate = useTranslate();
  const { shop } = useApi();
  
  // Read metafield for custom banner message
  const bannerMessage = useMetafield({
    namespace: 'custom',
    key: 'checkout_banner_message',
  });

  const bannerTitle = useMetafield({
    namespace: 'custom',
    key: 'checkout_banner_title',
  });

  return (
    <Banner
      title={bannerTitle?.value || translate('bannerTitle')}
      status="critical"
    >
      {bannerMessage?.value || translate('bannerMessage')}
    </Banner>
  );
}

