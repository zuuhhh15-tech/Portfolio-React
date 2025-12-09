import { Box, Container, Stack, Text, Link, HStack, Icon } from '@chakra-ui/react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <Box
            bg="gray.100"
            color="gray.700"
            mt="auto"
        >
            <Container
                as={Stack}
                maxW={'6xl'}
                py={4}
                direction={{ base: 'column', md: 'row' }}
                spacing={4}
                justify={{ base: 'center', md: 'space-between' }}
                align={{ base: 'center', md: 'center' }}
            >
                <Text>© 2024 Zuhaa Farooq. All rights reserved</Text>
                <HStack spacing={6}>
                    <Link href="https://github.com/zuuhhh15-tech" isExternal>
                        <Icon as={FaGithub} w={6} h={6} _hover={{ color: 'purple.500' }} />
                    </Link>
                    <Link href="https://www.linkedin.com/in/zuhaa-farooq-5970182a1" isExternal>
                        <Icon as={FaLinkedin} w={6} h={6} _hover={{ color: 'purple.500' }} />
                    </Link>
                    <Link href="mailto:zuhaafarooq99@gmail.com">
                        <Icon as={FaEnvelope} w={6} h={6} _hover={{ color: 'purple.500' }} />
                    </Link>
                </HStack>
            </Container>
        </Box>
    );
};

export default Footer;
