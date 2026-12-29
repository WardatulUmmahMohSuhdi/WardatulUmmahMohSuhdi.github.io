import org.mindrot.jbcrypt.BCrypt;

public class AuthService {

    // SECURE: Use BCrypt with auto-generated salt for password hashing
    public static String hashPassword(String password) {

        return BCrypt.hashpw(password, BCrypt.gensalt(12));
    }

    // SECURE: Verify password against stored hash
    public static boolean verifyPassword(
            String password,
            String storedHash) {

        return BCrypt.checkpw(password, storedHash);
    }
}
