namespace EquipmentLending.Api.Models
{
    public class User
    {
        public int Id { get; set; }                                 // Primary key
        public string Name { get; set; }        = string.Empty;
        public string Email { get; set; }       = string.Empty;
        public string Password { get; set; }    = string.Empty;
        public string Role { get; set; }        = "student";       // "student", "staff", or "admin"
        public string Token { get; set; } = string.Empty;   // Simulated login token
        
        public List<Request>? Requests { get; set; } = new();
    }
}

