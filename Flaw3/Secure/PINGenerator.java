import java.security.SecureRandom;

public class PINGenerator {

    // SECURE: Use SecureRandom for generating PIN
    private static final SecureRandom secureRandom = new SecureRandom();

    public static String generatePIN() {

        int pin = secureRandom.nextInt(10000);

        return String.format("%04d", pin);
    }
}
