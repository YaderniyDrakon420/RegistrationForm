import { useState } from "react"
import type { ChangeEvent, FormEvent } from "react"
import "./RegistrationForm.css";

type FormData = {
  email: string;
  password: string;
  confirmPassword: string;
  gender: string;
  country: string;
};

type Errors = {
  email?: string;
  password?: string;
  confirmPassword?: string;
  gender?: string;
  country?: string;
};

const countries = [
  { value: "ua", label: "Украина" },
  { value: "md", label: "Молдова" },
  { value: "pl", label: "Польша" },
  { value: "de", label: "Германия" },
  { value: "fr", label: "Франция" },
];

const RegistrationForm = () => {
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    country: ""
  });

  const [errors, setErrors] = useState<Errors>({});



  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // очищаємо помилку при вводі
    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));
  };

  const validate = (): boolean => {
    const newErrors: Errors = {};

    if (!formData.email) {
      newErrors.email = "Email обовʼязковий";
    } else if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(formData.email)) {
      newErrors.email = "Некоректний email";
    }

    if (!formData.password) {
      newErrors.password = "Пароль обовʼязковий";
    } else if (!/^(?=.*[A-Z])[A-Za-z\d]{5,10}$/.test(formData.password)) {
      newErrors.password = "Мінімум 5 символів, максимум 10 и 1 большая латинская буква";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Підтвердіть пароль";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Паролі не співпадають";
    }

    if (!formData.gender) {
    newErrors.gender = "Виберіть пол";
    }

    if (!formData.country) {
        newErrors.country = "Виберіть країну";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    console.log("Дані форми:", formData);
    alert("Реєстрація успішна");
  };

  return (
    <form noValidate onSubmit={handleSubmit}>
      <h2 className="form-title">Реєстрація</h2>

      <div className="form-group">
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>

      <div className="form-group">
        <input
          type="password"
          name="password"
          placeholder="Пароль"
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && <p className="error">{errors.password}</p>}
      </div>

      <div className="form-group">
        <input
          type="password"
          name="confirmPassword"
          placeholder="Підтвердження пароля"
          value={formData.confirmPassword}
          onChange={handleChange}
        />
        {errors.confirmPassword && (
          <p className="error">{errors.confirmPassword}</p>
        )}
      </div>
      <div className="form-group">
        <p className="label">Пол</p>
        <div className="radio-group">
            <label>
            <input type="radio" name="gender" value="male" onChange={handleChange} />
            Мужчина
            </label>
            <label>
            <input type="radio" name="gender" value="female" onChange={handleChange} />
            Женщина
            </label>
        </div>
            {errors.gender && <p className="error">{errors.gender}</p>}
        </div>
        <div className="form-group">
        <select
          name="country"
          value={formData.country}
          onChange={handleChange}
        >
          <option value="">Выберите страну</option>
          {countries.map((country) => (
            <option key={country.value} value={country.value}>
              {country.label}
            </option>
          ))}
        </select>
        {errors.country && <p className="error">{errors.country}</p>}
      </div>
      <button type="submit">Зареєструватися</button>
    </form>
  );
};

export default RegistrationForm;
