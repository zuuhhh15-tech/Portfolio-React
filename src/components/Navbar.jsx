import { Box, Flex, HStack, Button, Image, IconButton, useDisclosure, Stack } from '@chakra-ui/react';
import { HiMenu, HiX } from 'react-icons/hi';
import { Link as RouterLink } from 'react-router-dom';

const NavLink = ({ children, to }) => (
    <Button
        as={RouterLink}
        to={to}
        px={6}
        py={6}
        rounded={'full'}
        variant="ghost"
        fontSize="md"
        fontWeight="semibold"
        color="gray.700"
        _hover={{
            textDecoration: 'none',
            bg: 'purple.50',
            color: 'purple.600',
            transform: 'translateY(-2px)',
            transition: 'all 0.3s',
        }}
        _activeLink={{
            bg: 'purple.100',
            color: 'purple.700',
        }}
    >
        {children}
    </Button>
);

const Navbar = () => {
    const { isOpen, onOpen, onClose } = useDisclosure();

    const links = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Projects', path: '/projects' },
        { name: 'Experience', path: '/experience' },
        { name: 'Contact Me', path: '/contact' },
    ];

    return (
        <Box
            bg="white"
            px={6}
            position="sticky"
            top={0}
            zIndex={1000}
            boxShadow="sm"
            borderBottom="1px solid"
            borderColor="gray.100"
            backdropFilter="blur(10px)"
            bgColor="rgba(255, 255, 255, 0.95)"
        >
            <Flex h={20} alignItems={'center'} justifyContent={'space-between'} maxW="7xl" mx="auto">
                <Flex alignItems="center">
                    <Image
                        src="/zuha.jpeg"
                        alt="Zuhaa Farooq"
                        boxSize="55px"
                        borderRadius="full"
                        objectFit="cover"
                        mr={4}
                        border="3px solid"
                        borderColor="purple.400"
                        boxShadow="0 4px 14px 0 rgba(168, 85, 247, 0.3)"
                        transition="all 0.3s"
                        _hover={{
                            transform: 'scale(1.1)',
                            boxShadow: '0 6px 20px 0 rgba(168, 85, 247, 0.4)',
                        }}
                    />
                </Flex>

                <HStack spacing={2} alignItems={'center'}>
                    <HStack as={'nav'} spacing={1} display={{ base: 'none', md: 'flex' }}>
                        {links.map((link) => (
                            <NavLink key={link.name} to={link.path}>
                                {link.name}
                            </NavLink>
                        ))}
                    </HStack>
                </HStack>

                <IconButton
                    size={'lg'}
                    icon={isOpen ? <HiX /> : <HiMenu />}
                    aria-label={'Open Menu'}
                    display={{ md: 'none' }}
                    onClick={isOpen ? onClose : onOpen}
                    variant="ghost"
                    colorScheme="purple"
                    fontSize="24px"
                />
            </Flex>

            {isOpen ? (
                <Box pb={6} display={{ md: 'none' }}>
                    <Stack as={'nav'} spacing={3}>
                        {links.map((link) => (
                            <NavLink key={link.name} to={link.path} onClick={onClose}>
                                {link.name}
                            </NavLink>
                        ))}
                    </Stack>
                </Box>
            ) : null}
        </Box>
    );
};

export default Navbar;
