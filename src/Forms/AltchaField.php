<?php

namespace Atwx\SilverstripeAltchaSpamprotection\Forms;

use AltchaOrg\Altcha\V1\Altcha;
use AltchaOrg\Altcha\V1\Challenge;
use AltchaOrg\Altcha\V1\ChallengeOptions;
use AltchaOrg\Altcha\V1\Hasher\Algorithm;
use SilverStripe\Control\Director;
use SilverStripe\Core\Manifest\ModuleLoader;
use SilverStripe\Core\Validation\ValidationResult;
use SilverStripe\Forms\FormField;
use SilverStripe\View\Requirements;

class AltchaField extends FormField
{
    /**
     * HMAC key for Altcha
     * @config AltchaField.hmac_key
     */
    private static ?string $hmac_key = null;

    /**
     * Hashing algorithm to use (`SHA-1`, `SHA-256`, `SHA-512`, default: `SHA-256`).
     * @config AltchaField.algorithm
     */
    private static string $algorithm = 'SHA-256';

    /**
     * Default maximum number for the Altcha random number generator (default: 1,000,000)
     * @config AltchaField.default_max_number
     */
    private static int $default_max_number = ChallengeOptions::DEFAULT_MAX_NUMBER;

    /**
     * Default salt length for the Altcha challenges (default: 12)
     * @config AltchaField.default_salt_length
     */
    private static int $default_salt_length = 12;

    /**
     * Default expiration interval for the Altcha challenges (default: 20 seconds)
     * @config AltchaField.expires_interval
     */
    private static string $expires_interval = 'PT20S';

    /**
     * Endpoint to fetch challenge options from
     * @config AltchaField.challenge_endpoint
     */
    private static string $challenge_endpoint = '/_altchaspamprotection/challengeoptions';

    /**
     * Debug mode for Altcha
     * @config AltchaField.debug
     */
    private static ?bool $debug = null;

    /**
     * Validation extension, trick to make it SS5 and SS6 compatible
     */
    private static $extensions = [
        AltchaFieldValidationExtension::class,
    ];

    public function __construct($name, $title = null, $value = '')
    {
        parent::__construct($name, $title, $value);
        $hmac_key = $this->config()->get('hmac_key');
        if(!$hmac_key) {
            throw new \InvalidArgumentException('AltchaField.hmac_key configuration is required');
        }
        $this->altcha = new Altcha($hmac_key);
    }


    /**
     * Used as a CSS class on the field wrapper. Not "altcha", as the widget's own styles hide that.
     */
    public function Type()
    {
        return 'altcha-field';
    }

    public function generateChallenge(): Challenge
    {
        $algorithm = Algorithm::from($this->config()->get('algorithm'));
        $options = new ChallengeOptions(
            algorithm: $algorithm,
            maxNumber: $this->config()->get('default_max_number'),
            expires: (new \DateTimeImmutable())->add(new \DateInterval($this->config()->get('expires_interval'))),
            saltLength: $this->config()->get('default_salt_length')
        );

        return $this->altcha->createChallenge($options);
    }

    public function Field($properties = []): string
    {
        // Looked up rather than hardcoded, so that a fork with another package name works too
        $module = ModuleLoader::inst()->getManifest()->getModuleByPath(__DIR__)->getName();

        Requirements::javascript($module . ':client/dist/main.js', 
            [
                'defer' => true,
                'async' => true,
                'type' => 'module'
            ]
        );
        Requirements::css($module . ':client/dist/main2.css');

        $challengeUrl = $this->config()->get('challenge_endpoint');
        $fieldName = $this->getName();
        $defaults = [
            'ChallengeUrl' => $challengeUrl,
            'ID' => $fieldName,
            'Name' => $fieldName,
            'Debug' => $this->isDebugModeEnabled()
        ];

        $data = array_merge($defaults, is_array($properties) ? $properties : []);
        return $this->customise($data)->renderWith('Atwx\AltchaSpamprotection\Forms\AltchaField');
    }

    protected function isDebugModeEnabled(): bool
    {
        if($this->config()->get('debug') === null) {
            return Director::isDev();
        }
        return (bool) $this->config()->get('debug');
    }
}
