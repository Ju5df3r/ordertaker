<?php
/**
 * JWT Configuration
 * COFFEE LANG - PHP Backend
 */

class JWT {
    private $secret_key = "your-secret-key-change-this-in-production";
    private $algorithm = "HS256";
    private $token_expiry = 86400; // 24 hours in seconds
    private $refresh_expiry = 604800; // 7 days in seconds

    public function encode($payload) {
        $header = json_encode([
            "typ" => "JWT",
            "alg" => $this->algorithm
        ]);

        $payload['iat'] = time();
        $payload['exp'] = time() + $this->token_expiry;

        // Ensure branch_id is included in the token if provided
        if (isset($payload['branch_id'])) {
            $payload['branch_id'] = (int)$payload['branch_id'];
        }

        $base64UrlHeader = $this->base64UrlEncode($header);
        $base64UrlPayload = $this->base64UrlEncode(json_encode($payload));

        $signature = hash_hmac(
            'sha256',
            $base64UrlHeader . "." . $base64UrlPayload,
            $this->secret_key,
            true
        );

        $base64UrlSignature = $this->base64UrlEncode($signature);

        return $base64UrlHeader . "." . $base64UrlPayload . "." . $base64UrlSignature;
    }

    public function decode($token) {
        $tokenParts = explode('.', $token);
        
        if (count($tokenParts) !== 3) {
            return false;
        }
        
        list($header, $payload, $signature) = $tokenParts;
        
        $validSignature = hash_hmac(
            'sha256',
            $header . "." . $payload,
            $this->secret_key,
            true
        );
        
        if ($this->base64UrlEncode($validSignature) !== $signature) {
            return false;
        }
        
        $payload = json_decode($this->base64UrlDecode($payload), true);
        
        if (isset($payload['exp']) && $payload['exp'] < time()) {
            return false;
        }
        
        return $payload;
    }

    private function base64UrlEncode($data) {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }

    private function base64UrlDecode($data) {
        return base64_decode(strtr($data, '-_', '+/'));
    }

    public function generateRefreshToken($user_id) {
        $payload = [
            'user_id' => $user_id,
            'type' => 'refresh',
            'iat' => time(),
            'exp' => time() + $this->refresh_expiry
        ];
        
        return $this->encode($payload);
    }
}
?>
