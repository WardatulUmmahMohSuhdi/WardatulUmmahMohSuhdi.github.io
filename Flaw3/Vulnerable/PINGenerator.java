import java.util.Random;

public class PINGenerator {

    // VULNERABILITY: java.util.Random is a predictable statistical PRNG, not cryptographically secure
    public static String generatePIN() {

        Random random = new Random();

        int pin = random.nextInt(10000);

        return String.format("%04d", pin);
    }

    // Demonstrates that PIN outputs are deterministic if the seed is known or guessed
    public static String generatePredictablePIN(long seed) {

        Random random = new Random(seed);

        int pin = random.nextInt(10000);

        return String.format("%04d", pin);
    }
}
