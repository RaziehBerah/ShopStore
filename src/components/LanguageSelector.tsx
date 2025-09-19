import {
  Button,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
} from "@chakra-ui/react";
import { FaGlobe } from "react-icons/fa";
import useLanguage from "../hooks/useLanguage";

const LanguageSelector = () => {
  const { currentLanguage, changeLanguage } = useLanguage();

  const languages = [
    { code: "en", label: "English" },
    { code: "fa", label: "فارسی" },
  ];

  return (
    <Menu>
      <MenuButton as={Button} rightIcon={<FaGlobe />}>
        <Text>{languages.find((l) => l.code === currentLanguage)?.label}</Text>
      </MenuButton>
      <MenuList>
        {languages.map((lang) => (
          <MenuItem
            key={lang.code}
            onClick={() => {
              changeLanguage(lang.code as "en" | "fa");
            }}
          >
            {lang.label}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
};

export default LanguageSelector;
