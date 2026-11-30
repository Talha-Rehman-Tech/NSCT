BEGIN;

INSERT INTO question_options (id, question_id, option_order, option_text)
VALUES
('6891b6f8-bdae-583b-8b2f-685a94f511ea', '47618f90-ac06-5236-b792-11b5826b7a77', 0, 'Pause execution at a specific line'),
('26ac5fd9-8360-59f8-a938-31367114baa0', '47618f90-ac06-5236-b792-11b5826b7a77', 1, 'Style an element'),
('3effac72-2392-50f1-b7be-807c808ddce3', '47618f90-ac06-5236-b792-11b5826b7a77', 2, 'Encrypt data'),
('29670949-b1f7-5c5a-9507-3974493692b7', '47618f90-ac06-5236-b792-11b5826b7a77', 3, 'Route packets'),
('6401f7e7-15bd-5cee-acc1-4e6798560f63', '1ff93b31-df5d-5323-8c19-32aab67b17d4', 0, 'Different browsers may implement rendering and APIs differently'),
('351499e6-f93d-5a34-a6e6-2fb76850e6a5', '1ff93b31-df5d-5323-8c19-32aab67b17d4', 1, 'All browsers are identical'),
('feb8c7cb-33ef-536c-87af-b2c94da12732', '1ff93b31-df5d-5323-8c19-32aab67b17d4', 2, 'CSS does not exist'),
('811443e6-c6f9-5b75-80a7-5a01f444ad9b', '1ff93b31-df5d-5323-8c19-32aab67b17d4', 3, 'HTTP is optional'),
('444dff1b-0e26-5120-bd6f-f663553adb54', '374631d8-c982-57ce-a87b-894b761658c3', 0, 'Store an ordered collection of values'),
('9275a3bf-39e3-5fd2-a5da-6d0af30ed1a7', '374631d8-c982-57ce-a87b-894b761658c3', 1, 'Style elements'),
('f652c288-d1e2-5da1-aa0c-dbd75325266e', '374631d8-c982-57ce-a87b-894b761658c3', 2, 'Encrypt traffic'),
('504b8e31-938a-5dee-8c0f-15f06d989c57', '374631d8-c982-57ce-a87b-894b761658c3', 3, 'Query databases'),
('6154391f-3e3f-5d2e-a733-ba8d90ae464c', '9dc3330b-9855-599b-a26c-6a14e487b8f6', 0, 'User or browser events'),
('de1749ca-f96d-5f20-890f-d31ba8c4713a', '9dc3330b-9855-599b-a26c-6a14e487b8f6', 1, 'Database queries'),
('a072dded-66c5-5a2c-a038-355087b81e77', '9dc3330b-9855-599b-a26c-6a14e487b8f6', 2, 'CPU interrupts'),
('162deb13-25dd-58ef-9e0f-09b8c7369236', '9dc3330b-9855-599b-a26c-6a14e487b8f6', 3, 'Network cables'),
('26007c49-3dfa-5fea-aff5-1df2f03f58ac', 'c8b0c0d0-7f39-5ede-8a4b-41b95df499bd', 0, 'A string describing a value''s type'),
('7d6fea29-a4c2-5154-a426-80918b4e9c03', 'c8b0c0d0-7f39-5ede-8a4b-41b95df499bd', 1, 'A CSS class'),
('11faeff4-2735-5f2a-ae1a-93be249b706f', 'c8b0c0d0-7f39-5ede-8a4b-41b95df499bd', 2, 'A DOM node'),
('cb5078d1-d450-5ca8-92ec-8dbd2bd89980', 'c8b0c0d0-7f39-5ede-8a4b-41b95df499bd', 3, 'A database row'),
('786c96d4-a767-5449-8600-dd4a8b859050', 'b2313718-e549-5d1b-885e-077f89a65851', 0, 'To handle asynchronous user and network events without blocking'),
('f94e65ad-c02f-5ff9-846d-6ad2f59b4efe', 'b2313718-e549-5d1b-885e-077f89a65851', 1, 'To block the main thread'),
('f4913586-49ac-5625-9ce3-ce384b0f99f9', 'b2313718-e549-5d1b-885e-077f89a65851', 2, 'To replace CSS'),
('ee2eb67a-6207-58d8-9040-9db8054ea24b', 'b2313718-e549-5d1b-885e-077f89a65851', 3, 'To remove the DOM'),
('e914b2d8-e367-55a9-89e5-c62546cd5211', 'bb412600-a12a-56ba-80aa-a2347d26d330', 0, 'Prebuilt HTML, CSS and JS files'),
('cee2e5c1-d10e-5c8d-98c1-30c95d1e755c', 'bb412600-a12a-56ba-80aa-a2347d26d330', 1, 'Only database queries'),
('b040b330-b602-5d4e-81e7-e6152d09d9f7', 'bb412600-a12a-56ba-80aa-a2347d26d330', 2, 'Only server-side code'),
('2f8e7be0-43fc-503c-b16c-1034485439b3', 'bb412600-a12a-56ba-80aa-a2347d26d330', 3, 'Only CPU instructions'),
('ff96f772-33bd-5e22-a4e3-fef05a7c9b4c', '42b3e6c3-e636-527d-b5bf-619b461c17a8', 0, 'Separated per deployment environment'),
('f7b20a6e-03a5-5b8d-9379-2fb336982b9a', '42b3e6c3-e636-527d-b5bf-619b461c17a8', 1, 'Hard-coded identically everywhere'),
('4224535b-bd4e-5c80-9aaa-0ba9b8cca78f', '42b3e6c3-e636-527d-b5bf-619b461c17a8', 2, 'Stored in CSS'),
('a51d5391-e4da-5959-bc6f-9fb971f5a210', '42b3e6c3-e636-527d-b5bf-619b461c17a8', 3, 'Ignored'),
('be1aea28-a6f0-5785-8f8e-2ead8bf304b1', '5bfa490e-9a61-52e8-8a0d-e73da5951f48', 0, 'They reduce downtime and allow quick rollback'),
('71b0a7db-e50a-5fb6-820a-01c0d638fa8a', '5bfa490e-9a61-52e8-8a0d-e73da5951f48', 1, 'They encrypt CSS'),
('a529e8cb-ad19-5ee4-96c8-6a9b31330493', '5bfa490e-9a61-52e8-8a0d-e73da5951f48', 2, 'They remove testing'),
('a0fe4786-ac2b-5273-96f1-5c6c650db3aa', '5bfa490e-9a61-52e8-8a0d-e73da5951f48', 3, 'They disable HTTPS'),
('03571986-68d6-543f-b0ed-3e7774334aec', '1b7b304b-6a4d-5ae0-8bf9-f5deab1c901a', 0, 'Make HTTP requests from JavaScript'),
('707214b1-8cf0-5271-896a-6b3ccbf5a08a', '1b7b304b-6a4d-5ae0-8bf9-f5deab1c901a', 1, 'Style elements'),
('81b7fe6d-4cf6-5b3f-af86-9261eda6808c', '1b7b304b-6a4d-5ae0-8bf9-f5deab1c901a', 2, 'Compile code'),
('b743670b-64d9-5360-b65c-44c987c88608', '1b7b304b-6a4d-5ae0-8bf9-f5deab1c901a', 3, 'Encrypt databases'),
('ed7db851-6dbf-5562-96e8-13456c9f12ae', 'ce75ff9f-4ded-540b-9377-4838a905aa94', 0, 'Events propagate from child to parent elements'),
('d7a8f189-b2e4-580c-96a0-237f34496937', 'ce75ff9f-4ded-540b-9377-4838a905aa94', 1, 'Events never propagate'),
('624deb31-a90e-579e-ad42-10ce07eb0884', 'ce75ff9f-4ded-540b-9377-4838a905aa94', 2, 'Events only affect CSS'),
('dc4048a8-a5f2-5dcf-9007-a63283e32283', 'ce75ff9f-4ded-540b-9377-4838a905aa94', 3, 'Events delete DOM nodes'),
('1fd0e9a4-4155-5c53-9b94-22aae7138eb5', '3c45a363-a4ac-5e32-9324-fff7080fe6e6', 0, 'Errors may go unnoticed and leave the app in an inconsistent state'),
('92afc794-d4f4-52b6-a02d-3a391a34e8d2', '3c45a363-a4ac-5e32-9324-fff7080fe6e6', 1, 'They improve performance'),
('942badea-a82d-5b76-8073-f9ea961ce912', '3c45a363-a4ac-5e32-9324-fff7080fe6e6', 2, 'They encrypt data'),
('9c29cd96-3b6c-588b-aed9-983cec0f7cc7', '3c45a363-a4ac-5e32-9324-fff7080fe6e6', 3, 'They style pages'),
('bae2fa39-6161-592f-b53d-fdf50071d054', '7d9e7029-875f-57ac-9d4a-dee0c60bd40c', 0, 'A specific URL where an API accepts requests'),
('b176c858-bae5-5b1b-b906-ba76347b4632', '7d9e7029-875f-57ac-9d4a-dee0c60bd40c', 1, 'A CSS selector'),
('236ccc87-b4a2-586d-be73-b3a73d40a6a6', '7d9e7029-875f-57ac-9d4a-dee0c60bd40c', 2, 'A database table'),
('2de27030-c5ff-59c9-8554-df50dbe11674', '7d9e7029-875f-57ac-9d4a-dee0c60bd40c', 3, 'A CPU register'),
('994ec586-f867-54e5-ab98-bd3954476b75', '15f0f215-01f7-5242-a1d7-721941a0f2bc', 0, 'Control how many requests a client can make'),
('14c9cf6c-8f65-51a8-8f9f-b990cc978da6', '15f0f215-01f7-5242-a1d7-721941a0f2bc', 1, 'Encrypt responses'),
('a1b00d40-00c9-5dcf-aa02-356a10402d7e', '15f0f215-01f7-5242-a1d7-721941a0f2bc', 2, 'Style pages'),
('c68a3bbd-adda-5618-8fc8-01d7d102d59d', '15f0f215-01f7-5242-a1d7-721941a0f2bc', 3, 'Compress images'),
('ce857711-73d5-514c-9d42-0192a7b24db4', 'c754014b-93f3-51a2-83d4-57a46b9033ed', 0, 'It allows changes without breaking existing clients'),
('03492cde-da74-5347-8169-f901a2d32726', 'c754014b-93f3-51a2-83d4-57a46b9033ed', 1, 'It increases CSS size'),
('44603007-6e19-5713-a509-babb69cdeb98', 'c754014b-93f3-51a2-83d4-57a46b9033ed', 2, 'It removes authentication'),
('c0f6592d-dd97-56a5-be13-22b786a2cb2a', 'c754014b-93f3-51a2-83d4-57a46b9033ed', 3, 'It disables HTTP'),
('f2a6cfbe-fee0-5af7-bf33-c1e721c663da', '1789b48f-97f6-52b4-a58b-0b1c0820a722', 0, 'Data that determines UI rendering'),
('f5aa8709-e117-5d99-9fc6-010888d2650b', '1789b48f-97f6-52b4-a58b-0b1c0820a722', 1, 'A CSS file'),
('401f4967-7325-5d8b-b310-10ca61db3b69', '1789b48f-97f6-52b4-a58b-0b1c0820a722', 2, 'A database table'),
('a2e7e031-2f48-5930-82e4-3b6636fa8f1c', '1789b48f-97f6-52b4-a58b-0b1c0820a722', 3, 'A network protocol'),
('b50632d3-9680-5250-aeff-5a5cd4d731b3', 'ab290e21-381f-52be-b1f1-9734d84426d1', 0, 'Minimizing direct DOM updates through diffing'),
('c7e362ae-966b-5c94-bb09-e2326bfcfe84', 'ab290e21-381f-52be-b1f1-9734d84426d1', 1, 'Removing HTML'),
('aeb34e42-1678-505e-9fdf-f23a68d754e0', 'ab290e21-381f-52be-b1f1-9734d84426d1', 2, 'Encrypting CSS'),
('1570a2cf-5494-57ee-b449-7674d6b0ca9c', 'ab290e21-381f-52be-b1f1-9734d84426d1', 3, 'Disabling JavaScript'),
('3fd00f39-ba7f-550a-8460-48121c88e093', 'bd236223-dedf-51d6-b680-b3ec774c69af', 0, 'It wastes CPU work and can cause unnecessary DOM updates'),
('7d1eb554-c9f1-5125-8240-2072e88e35ba', 'bd236223-dedf-51d6-b680-b3ec774c69af', 1, 'It reduces database size'),
('a822e682-8b7e-5066-9669-f393e69a9e22', 'bd236223-dedf-51d6-b680-b3ec774c69af', 2, 'It encrypts traffic'),
('260c0a25-5bf3-50f3-902e-7f1529e7f9df', 'bd236223-dedf-51d6-b680-b3ec774c69af', 3, 'It removes CSS'),
('5ede03bc-e001-5433-8198-30f15d2edfa9', 'ca065e3f-7108-5d0d-add5-3f58b06d7a85', 0, 'Catch regressions early'),
('ab92f7d1-264d-5e61-992b-2418f54c5622', 'ca065e3f-7108-5d0d-add5-3f58b06d7a85', 1, 'Replace all manual review'),
('6a1fa767-cda4-5e6d-9bca-2a5f740fb34f', 'ca065e3f-7108-5d0d-add5-3f58b06d7a85', 2, 'Encrypt data'),
('88fad1b0-4522-5d1a-be43-108b5ff84921', 'ca065e3f-7108-5d0d-add5-3f58b06d7a85', 3, 'Style pages'),
('a2c2e7e8-7ac2-5bcc-9ce7-def85431460b', '6b66bfb0-7b6e-5b92-99f2-ad70ed571ec5', 0, 'Install and manage project dependencies'),
('1876c357-4e9f-534d-bfbb-054e23882a95', '6b66bfb0-7b6e-5b92-99f2-ad70ed571ec5', 1, 'Style elements'),
('e8fa04f8-7387-5cfb-8a59-e90d370f6768', '6b66bfb0-7b6e-5b92-99f2-ad70ed571ec5', 2, 'Route packets'),
('a9bf1da8-d615-5909-806b-7e1a515154bf', '6b66bfb0-7b6e-5b92-99f2-ad70ed571ec5', 3, 'Encrypt databases'),
('ac031346-df98-5a33-83c8-66392eead8ca', 'cf1f168a-d235-599a-bc90-b338d9584853', 0, 'Vulnerable dependencies can introduce security risks'),
('4d8ee77d-1d07-5d7a-8645-aa16268eab06', 'cf1f168a-d235-599a-bc90-b338d9584853', 1, 'Dependencies reduce CPU speed'),
('ea3f90aa-3f9c-56a6-b6f5-3e9db88979af', 'cf1f168a-d235-599a-bc90-b338d9584853', 2, 'Dependencies remove CSS'),
('dc466589-549f-54b9-8a9e-5c6b8d07c61c', 'cf1f168a-d235-599a-bc90-b338d9584853', 3, 'Dependencies disable HTTP'),
('0daf3707-b977-5279-85e8-89a7f6fcc919', '45a76995-bea8-5e93-adb2-4bd7be756091', 0, 'Reuse database connections efficiently'),
('3fac86de-57ba-58a1-a3e3-6a24433e5c8d', '45a76995-bea8-5e93-adb2-4bd7be756091', 1, 'Style pages'),
('d95b1dfe-51e9-5657-986d-ca771d7319c9', '45a76995-bea8-5e93-adb2-4bd7be756091', 2, 'Encrypt CSS'),
('3ff38272-d5ca-5354-9e69-3c5abf843820', '45a76995-bea8-5e93-adb2-4bd7be756091', 3, 'Animate elements'),
('18e0e41c-07d3-542d-b68e-2775aae8205f', '34fb1574-5149-5a2e-aa19-61be1cc191ce', 0, 'Diagnosing issues and monitoring behavior'),
('364fb731-3a91-568a-a910-424bd68d51b1', '34fb1574-5149-5a2e-aa19-61be1cc191ce', 1, 'Styling elements'),
('0435db2f-0b0f-5774-8a30-1d6fb4e8a17c', '34fb1574-5149-5a2e-aa19-61be1cc191ce', 2, 'Compressing images'),
('66800311-7346-5a02-b786-0e720b5071e1', '34fb1574-5149-5a2e-aa19-61be1cc191ce', 3, 'Routing packets'),
('6453ea73-96e6-56b1-adf4-e26aca258c1e', 'e86eb2a4-815c-5ef8-99ee-463ca4df2fb0', 0, 'It adds more servers to handle load beyond a single machine''s limits'),
('a1fdc805-25ab-5014-9a52-0f4aafcb91fb', 'e86eb2a4-815c-5ef8-99ee-463ca4df2fb0', 1, 'It reduces code size'),
('d5a095cc-275d-57fe-bb0d-f20aa74254bd', 'e86eb2a4-815c-5ef8-99ee-463ca4df2fb0', 2, 'It encrypts CSS'),
('15cf6cfe-3e64-5b7d-b4c9-a3c3aaab89f3', 'e86eb2a4-815c-5ef8-99ee-463ca4df2fb0', 3, 'It removes databases'),
('0700635b-36ae-5f11-b616-8dc7e4b1fc6f', '60d901e3-853a-5fc5-8884-e942cd5c643b', 0, 'Provides interactive, data-driven functionality'),
('4c9006c7-ab92-512c-8e94-c60dc79c3517', '60d901e3-853a-5fc5-8884-e942cd5c643b', 1, 'Contains no HTML'),
('c5a559d7-f63b-50fb-b8a2-dacc307851e8', '60d901e3-853a-5fc5-8884-e942cd5c643b', 2, 'Cannot use CSS'),
('ac7712bb-f316-5f81-adec-149a2bf11ee5', '60d901e3-853a-5fc5-8884-e942cd5c643b', 3, 'Has no server'),
('a1da9efa-b622-54f2-8acb-52745d560ae6', '369f531d-2c74-5430-9067-7713d287f0d8', 0, 'The browser or device requesting resources'),
('fa992870-495f-582a-b6a1-4ca7faa19014', '369f531d-2c74-5430-9067-7713d287f0d8', 1, 'The database server'),
('f42942fd-c050-59d5-9c50-4060cff9ece4', '369f531d-2c74-5430-9067-7713d287f0d8', 2, 'The CPU'),
('45c2b7da-72bd-5849-b733-4a2aa0a12e89', '369f531d-2c74-5430-9067-7713d287f0d8', 3, 'The network router'),
('06048035-42a5-55d3-8861-32b77f28ee2d', '349e3893-48a2-5b7c-bf1a-5a34c5dc5e3e', 0, 'Smoother navigation without full page reloads'),
('ac777099-1545-53a0-ba13-db14abc6a2ba', '349e3893-48a2-5b7c-bf1a-5a34c5dc5e3e', 1, 'No JavaScript required'),
('679935bb-d63f-5f21-a7f7-dfb9236b7472', '349e3893-48a2-5b7c-bf1a-5a34c5dc5e3e', 2, 'No server needed'),
('d49cca09-27d5-5590-8a4e-0cf11dfb0cad', '349e3893-48a2-5b7c-bf1a-5a34c5dc5e3e', 3, 'No CSS required'),
('7708ebce-7c62-58a5-9d94-10424a3f0c32', 'd981217e-e3d5-5bed-8690-8e582d95d468', 0, 'They must download and execute a larger JavaScript bundle before rendering'),
('7ff836fc-dda6-534d-83d1-594f4c78e984', 'd981217e-e3d5-5bed-8690-8e582d95d468', 1, 'They use no HTML'),
('99446bae-afa5-5316-9da1-c4cb3b303259', 'd981217e-e3d5-5bed-8690-8e582d95d468', 2, 'They cannot use CSS'),
('87ac5e15-4995-50fc-aeab-b6f559cef895', 'd981217e-e3d5-5bed-8690-8e582d95d468', 3, 'They do not use HTTP'),
('90d9b134-e468-5369-be79-867f94b60d9f', '1f13cf29-c157-542c-8db4-d42a11da7929', 0, 'Data such as JSON or HTML'),
('f62f5919-c8da-5d13-b7d5-2c5f5365a996', '1f13cf29-c157-542c-8db4-d42a11da7929', 1, 'Only images'),
('dbad8874-97c7-550a-b7c2-188916e580d4', '1f13cf29-c157-542c-8db4-d42a11da7929', 2, 'Only CSS'),
('29d5f249-741b-522e-97de-38cb7c1e9387', '1f13cf29-c157-542c-8db4-d42a11da7929', 3, 'Only CPU instructions'),
('7fdfa6ad-146f-52f0-a8fc-db5b8bccbda2', '46f4ac69-115d-5e6b-8d44-77058a943ece', 0, 'The server host'),
('4f643183-6749-5c24-85e5-6dbc7b2f4aa3', '46f4ac69-115d-5e6b-8d44-77058a943ece', 1, 'The user''s keyboard'),
('510b5c51-962e-58c6-87cb-10fa4b2f90db', '46f4ac69-115d-5e6b-8d44-77058a943ece', 2, 'The GPU only'),
('14a4fe29-cb3a-57e1-92b1-6da3316372fc', '46f4ac69-115d-5e6b-8d44-77058a943ece', 3, 'The monitor'),
('cf8584cb-3db3-5441-972a-a3b073fcc87e', '93f2f2a5-1651-5acf-aba2-c81973a83809', 0, 'Reducing repeated expensive computations or database queries'),
('3928c163-b887-5cec-91e2-5f7a88f7d294', '93f2f2a5-1651-5acf-aba2-c81973a83809', 1, 'Encrypting CSS'),
('378a27ed-d252-5786-974c-0cb708d5864a', '93f2f2a5-1651-5acf-aba2-c81973a83809', 2, 'Styling pages'),
('93e6e23d-0050-598c-951c-41e1a87db5e8', '93f2f2a5-1651-5acf-aba2-c81973a83809', 3, 'Routing packets'),
('0ea13188-79d4-5c64-a1cd-cb6cef60127c', '014b8d8d-cb1a-569b-b36c-fe521f59af27', 0, 'It delivers fully rendered HTML that crawlers can index'),
('fd040add-a5e0-5dc4-9060-6a626817fc6e', '014b8d8d-cb1a-569b-b36c-fe521f59af27', 1, 'It removes HTTP'),
('72d9d19d-d86a-5712-badd-6476a6118806', '014b8d8d-cb1a-569b-b36c-fe521f59af27', 2, 'It disables CSS'),
('3a7d6f07-8998-5b8e-a576-0ece908d4f2d', '014b8d8d-cb1a-569b-b36c-fe521f59af27', 3, 'It encrypts content'),
('464b932a-c04c-51e3-b1ff-453b2fa3ff27', '071b6501-70a3-5f46-bab4-b7edb46c576b', 0, 'Success'),
('31a9b827-8381-5447-bc7d-9334cdcd7218', '071b6501-70a3-5f46-bab4-b7edb46c576b', 1, 'Not Found'),
('eb7aa07c-0148-5115-82c0-336faed650fd', '071b6501-70a3-5f46-bab4-b7edb46c576b', 2, 'Server Error'),
('2655d08d-f1c9-51e3-be3b-5a26df219f9b', '071b6501-70a3-5f46-bab4-b7edb46c576b', 3, 'Redirect'),
('76009a29-ec85-538f-ad0d-dcd2afeb1a58', '31649e2d-1417-510c-92af-20541b3683d4', 0, 'Server error'),
('2e78d9d4-9e39-5628-8e6e-fd3e1e393ac9', '31649e2d-1417-510c-92af-20541b3683d4', 1, 'Success'),
('efb628b0-ea72-55e1-aaae-1fbd8cc10b67', '31649e2d-1417-510c-92af-20541b3683d4', 2, 'Redirect'),
('e1d07a9e-6793-52dd-9f31-160a90cd8d54', '31649e2d-1417-510c-92af-20541b3683d4', 3, 'Not modified'),
('e1820cb1-dd85-5535-94ea-34760a43fb71', '03d2303e-604f-5221-bd0d-3c271a3621e7', 0, 'Full-duplex communication over a persistent connection'),
('f234fa48-a1ec-5715-994b-80c49c820c99', '03d2303e-604f-5221-bd0d-3c271a3621e7', 1, 'Only one-way requests'),
('0020c5d0-6231-5cd5-b47a-28d79eababe9', '03d2303e-604f-5221-bd0d-3c271a3621e7', 2, 'Only file transfer'),
('94e7cfec-5554-5af4-9c10-37b47443cc3a', '03d2303e-604f-5221-bd0d-3c271a3621e7', 3, 'Only DNS lookups'),
('a196b575-8b80-543b-a350-5c7b00f9d2bb', '61ed4957-8ea2-548c-9a45-a7abcaa084bc', 0, 'It multiplexes streams over a single connection'),
('0d1e1645-4834-5e05-bd4d-214cfefccb58', '61ed4957-8ea2-548c-9a45-a7abcaa084bc', 1, 'It removes headers'),
('7b452f7f-6e65-5461-bca5-105bc568dba3', '61ed4957-8ea2-548c-9a45-a7abcaa084bc', 2, 'It disables TLS'),
('21de819f-360b-53d1-933f-c482491ec26e', '61ed4957-8ea2-548c-9a45-a7abcaa084bc', 3, 'It removes status codes'),
('8af5d18c-df58-5997-9ca0-29b37d8e0d67', 'bc6cc8a3-3d6a-5e3f-8c83-2c195fb71d66', 0, 'The structure of tables and relationships'),
('8d295b51-9a76-56c7-9d94-0472451e8a57', 'bc6cc8a3-3d6a-5e3f-8c83-2c195fb71d66', 1, 'CSS colors'),
('b4702757-bc6d-5853-a10c-8e507de6b668', 'bc6cc8a3-3d6a-5e3f-8c83-2c195fb71d66', 2, 'HTTP headers'),
('788f314f-48fa-5fe6-afbc-44aef88cf6ae', 'bc6cc8a3-3d6a-5e3f-8c83-2c195fb71d66', 3, 'CPU registers'),
('14495a81-8c7c-5f64-ab8c-e463372079be', 'dc66a657-d129-56dd-b9a1-450867399be6', 0, 'Reusing open connections instead of creating new ones per request'),
('d0726f29-0ea8-58ae-996b-519b6d6af238', 'dc66a657-d129-56dd-b9a1-450867399be6', 1, 'Encrypting queries'),
('b3cbebf1-9a94-56f5-85ef-aab9a6501b7c', 'dc66a657-d129-56dd-b9a1-450867399be6', 2, 'Styling results'),
('b8a266fe-2965-50ed-993a-a48929ab38cc', 'dc66a657-d129-56dd-b9a1-450867399be6', 3, 'Compressing tables'),
('7a072a9b-5de5-509a-9130-72d36a46aef4', 'cca84903-d13c-5e3f-a9e5-e326180ef53d', 0, 'Indexes must be updated on writes, adding overhead'),
('7b2a0647-32e8-538e-b23f-8d5e2214c9af', 'cca84903-d13c-5e3f-a9e5-e326180ef53d', 1, 'Indexes remove data'),
('59ae4998-eabf-528b-8bc7-1c548cd3dcb8', 'cca84903-d13c-5e3f-a9e5-e326180ef53d', 2, 'Indexes disable transactions'),
('489fa992-284f-5b4c-ba71-fdf3e8e4b8c4', 'cca84903-d13c-5e3f-a9e5-e326180ef53d', 3, 'Indexes encrypt rows'),
('a223795c-eca9-5cd3-b695-6cf434b38ac9', '1302a561-addd-58d7-8b3d-35551604f105', 0, 'Create form controls for user input'),
('a5a4f3d2-6070-5da0-a2d9-8b4899eb247a', '1302a561-addd-58d7-8b3d-35551604f105', 1, 'Style text'),
('a3c8ddda-1197-5975-9cd5-43573c368e89', '1302a561-addd-58d7-8b3d-35551604f105', 2, 'Query databases'),
('b276f830-3321-592a-a261-abd165479593', '1302a561-addd-58d7-8b3d-35551604f105', 3, 'Encrypt data'),
('93f34dea-ba2f-510d-9fbb-0e2ad52bf1ad', '69fe6c35-8175-5194-b82e-2f8c6f8c82a7', 0, 'Makes the field mandatory before form submission'),
('457f79f5-e943-598a-abb2-fe392477218f', '69fe6c35-8175-5194-b82e-2f8c6f8c82a7', 1, 'Styles the field'),
('aa5717b9-e752-570f-b13c-c9c22b27b99e', '69fe6c35-8175-5194-b82e-2f8c6f8c82a7', 2, 'Encrypts the value'),
('5b393918-b914-5b91-b6ec-1bbbd12f43d2', '69fe6c35-8175-5194-b82e-2f8c6f8c82a7', 3, 'Compresses the form'),
('587674ee-5d0b-524b-8636-ea0a924ff6ca', '2a5fa60c-ea87-5761-b938-65cacea6b939', 0, 'To improve accessibility and usability'),
('3c958310-6b1e-59d9-8dce-0af285a84521', '2a5fa60c-ea87-5761-b938-65cacea6b939', 1, 'To encrypt input'),
('ace7adfd-04b1-5511-93fc-aa7667a503f7', '2a5fa60c-ea87-5761-b938-65cacea6b939', 2, 'To compress data'),
('5c5a4bbd-a627-5145-963c-33d8411fb2e5', '2a5fa60c-ea87-5761-b938-65cacea6b939', 3, 'To style buttons'),
('29ada9e0-017c-52f2-86a3-d8f518a18cac', 'c98baf25-2b55-5798-959e-3689d49c16b0', 0, 'Encrypting communication with TLS'),
('1bf4c704-d828-5c1b-a74f-0667b93125bd', 'c98baf25-2b55-5798-959e-3689d49c16b0', 1, 'Compressing images'),
('b107ccfb-9355-5cbd-8dea-23540c3daa3a', 'c98baf25-2b55-5798-959e-3689d49c16b0', 2, 'Styling pages'),
('0c2512da-fb46-5ea4-85ef-501278ea46d2', 'c98baf25-2b55-5798-959e-3689d49c16b0', 3, 'Indexing databases'),
('e07170df-d08a-516d-9614-91286e9ecae0', '530085a3-495a-53db-a523-38ffac629ee0', 0, 'Verifying that a request originated from the intended site'),
('a4525077-0e03-5b71-8148-49e903562dcd', '530085a3-495a-53db-a523-38ffac629ee0', 1, 'Encrypting cookies'),
('e83894e0-7f77-5100-b5ac-c615ba398450', '530085a3-495a-53db-a523-38ffac629ee0', 2, 'Compressing forms'),
('64390816-4bf3-5b91-827d-27e9989db33a', '530085a3-495a-53db-a523-38ffac629ee0', 3, 'Styling buttons'),
('3dc6b7ae-ecae-54e9-b9eb-d8c3bccfe451', '51621b62-9844-5c18-9520-74ccace95d6b', 0, 'A breach exposes all user credentials directly'),
('cdeec9d5-4e3f-5d18-91ed-31c81b143339', '51621b62-9844-5c18-9520-74ccace95d6b', 1, 'It slows the server'),
('ed4dda31-3adb-53d0-a04a-7571233a6d5b', '51621b62-9844-5c18-9520-74ccace95d6b', 2, 'It increases CSS size'),
('d4b7ed95-ebc5-51dd-b993-712816b6b705', '51621b62-9844-5c18-9520-74ccace95d6b', 3, 'It disables HTTPS'),
('d1656649-0e69-57fd-8b68-7deaa01da800', '2d456335-2163-5c16-923d-8e913834dd3d', 0, 'Text color'),
('cbe105a8-3c68-51a4-803b-37735f486a9e', '2d456335-2163-5c16-923d-8e913834dd3d', 1, 'Database color'),
('47fd91ad-0a80-53d5-9567-7798589a6723', '2d456335-2163-5c16-923d-8e913834dd3d', 2, 'Network color'),
('4f045ea9-56b7-5d96-9e3f-a2d37f5cfb81', '2d456335-2163-5c16-923d-8e913834dd3d', 3, 'CPU color'),
('0d157fe2-7c88-5a21-8dfa-d4f77f4f1dc0', '7c446e8d-2823-54b0-8c10-89026c806ea7', 0, 'Relative to its nearest positioned ancestor'),
('ec5a3458-6c92-5dec-aeed-e1ecfac662d7', '7c446e8d-2823-54b0-8c10-89026c806ea7', 1, 'Relative to the viewport always'),
('a34855a2-8824-590d-8126-ab4db5ef3572', '7c446e8d-2823-54b0-8c10-89026c806ea7', 2, 'In normal flow'),
('806e852f-3403-531a-afa9-65b7611cc581', '7c446e8d-2823-54b0-8c10-89026c806ea7', 3, 'Only in tables'),
('c6b8d1c4-be2f-5571-a24f-fa79e1534b48', 'f90f7bf3-cf63-558e-8928-13c70f7aa274', 0, 'It overrides specificity and makes styles harder to maintain'),
('4760fd36-e12e-5140-bf53-fe1d14ab4f15', 'f90f7bf3-cf63-558e-8928-13c70f7aa274', 1, 'It removes CSS'),
('ab980e09-c3f0-5d21-a359-152c025aed7c', 'f90f7bf3-cf63-558e-8928-13c70f7aa274', 2, 'It encrypts styles'),
('9af90749-133b-596c-8b39-dcfdc859be72', 'f90f7bf3-cf63-558e-8928-13c70f7aa274', 3, 'It disables selectors'),
('d4807b94-6f55-56cb-bd68-22f426dec2d8', 'f60ee880-3545-5e2d-be04-ea82d2e6bdfd', 0, 'Loading only necessary JavaScript for the current view'),
('fad0db70-2998-5ccf-b073-4a2f3b774fc4', 'f60ee880-3545-5e2d-be04-ea82d2e6bdfd', 1, 'Encrypting scripts'),
('c70e983e-75c8-5329-b98c-f7555d5f8acb', 'f60ee880-3545-5e2d-be04-ea82d2e6bdfd', 2, 'Styling pages'),
('a2ca65f5-ac7f-5564-bf90-68992863851f', 'f60ee880-3545-5e2d-be04-ea82d2e6bdfd', 3, 'Compressing databases'),
('f97506b9-afde-5407-8cf1-7dcac7607564', 'ed8bf36f-7c56-5e95-be16-c4ef6b77b746', 0, 'Load likely-needed resources before they are requested'),
('bd4c9f2c-d8a3-53a4-ab95-fd48e707f778', 'ed8bf36f-7c56-5e95-be16-c4ef6b77b746', 1, 'Delete cached files'),
('331e7f0c-a210-5f0d-9529-2d681b6ace52', 'ed8bf36f-7c56-5e95-be16-c4ef6b77b746', 2, 'Encrypt traffic'),
('3c553a2b-eb46-5033-a7e7-178ef9de7cd3', 'ed8bf36f-7c56-5e95-be16-c4ef6b77b746', 3, 'Reduce CSS'),
('dff38167-87d4-5bc9-b04a-70f4887b6835', 'e296afdc-f48c-5cea-8ee0-64555f7336f2', 0, 'Limited bandwidth and slower CPUs increase download and parse time'),
('569947ec-d103-5202-8118-6b256af33367', 'e296afdc-f48c-5cea-8ee0-64555f7336f2', 1, 'Mobile devices have no browsers'),
('3962b031-e46d-550a-b5d7-4c0727c03c8f', 'e296afdc-f48c-5cea-8ee0-64555f7336f2', 2, 'Mobile networks block HTTP'),
('63640456-158e-5e1a-8fd6-2d26fa369e11', 'e296afdc-f48c-5cea-8ee0-64555f7336f2', 3, 'JavaScript is not supported'),
('269eeefa-c566-5d98-9544-18e1cc45d88c', '19937430-4d7e-526a-998a-c9f6c7c3c65b', 0, 'Control page scaling on mobile devices'),
('6597b0a9-ad2c-5734-8b54-b59bc682f1bc', '19937430-4d7e-526a-998a-c9f6c7c3c65b', 1, 'Encrypt CSS'),
('bc8a6012-a6ca-5cd2-bad5-f8180c38cba0', '19937430-4d7e-526a-998a-c9f6c7c3c65b', 2, 'Compress images'),
('8c1a3247-7ca2-5d6c-96ba-befdab1c62b2', '19937430-4d7e-526a-998a-c9f6c7c3c65b', 3, 'Index databases'),
('d4d88864-aaa9-5a79-b8dc-23de01a38cbd', '72f98f0a-b7f3-5e35-a7c3-c249ca5aacc8', 0, 'Relative units and fractions'),
('a0ce6cda-3c1d-5b44-866b-e35f8b6c6bf1', '72f98f0a-b7f3-5e35-a7c3-c249ca5aacc8', 1, 'Only fixed pixels'),
('3690bc3d-92b6-5391-8905-2d6e5e666599', '72f98f0a-b7f3-5e35-a7c3-c249ca5aacc8', 2, 'Only tables'),
('c5cc69fe-85e9-52fc-a778-98e501877f10', '72f98f0a-b7f3-5e35-a7c3-c249ca5aacc8', 3, 'Only absolute positioning'),
('9c6f2ada-3780-5a80-9249-88a1507a6f35', '5f1c9a66-fc4d-54de-a98e-f32e0cc3439f', 0, 'Small targets increase mis-taps and reduce usability'),
('4d1bbb87-50be-5fde-9c13-fd568bd76839', '5f1c9a66-fc4d-54de-a98e-f32e0cc3439f', 1, 'Large targets encrypt data'),
('ea5e38e7-7291-5488-800c-e7d7598065c3', '5f1c9a66-fc4d-54de-a98e-f32e0cc3439f', 2, 'Small targets improve SEO'),
('441414b0-1314-53dc-b9aa-e4ac070c9ca4', '5f1c9a66-fc4d-54de-a98e-f32e0cc3439f', 3, 'Large targets disable CSS'),
('b34d256d-6336-519e-893d-ab77ca80d78c', 'fdea13d2-4c41-5390-a69c-b0ce5366d548', 0, 'A resource was not found'),
('3671ecc4-35ed-593a-8964-ed05e0e4a781', 'fdea13d2-4c41-5390-a69c-b0ce5366d548', 1, 'A server crash'),
('b2921282-0e6b-5ea1-9002-1d0aa840c8fb', 'fdea13d2-4c41-5390-a69c-b0ce5366d548', 2, 'A redirect'),
('ef79fb9d-45b5-5417-ba90-ae0be19aeaa5', 'fdea13d2-4c41-5390-a69c-b0ce5366d548', 3, 'A successful request'),
('95e29c00-9077-5455-88a5-0c4bb4a2ab03', '15f5cc8e-601e-5d80-a315-d51cce3332fa', 0, 'Individual functions or components'),
('891a0f34-5b70-50ef-8695-de1ca618b00f', '15f5cc8e-601e-5d80-a315-d51cce3332fa', 1, 'Full user journeys'),
('42d9620b-d57f-5903-9695-f789d4afd1fc', '15f5cc8e-601e-5d80-a315-d51cce3332fa', 2, 'Hardware drivers'),
('53ec08ed-02a2-50f8-94f2-75c7f28af187', '15f5cc8e-601e-5d80-a315-d51cce3332fa', 3, 'Network cables'),
('05d6254f-9d7e-5418-bdce-cc92092a3c5d', '90263f18-1d67-57b9-a679-9f3d7654d20b', 0, 'Intermittent failures make it hard to distinguish real defects from noise'),
('7c206c07-1c1a-5d2f-aba5-20073352f8fc', '90263f18-1d67-57b9-a679-9f3d7654d20b', 1, 'They always pass'),
('b560e4b4-0747-5125-b95f-dd51bc59c954', '90263f18-1d67-57b9-a679-9f3d7654d20b', 2, 'They encrypt results'),
('80ccd66f-1fa2-5dc0-bd5f-e16960fcb451', '90263f18-1d67-57b9-a679-9f3d7654d20b', 3, 'They remove coverage'),
('4d2e72b4-cd52-53ab-aa8c-2ee2d29b342c', '4621ab63-3545-5e52-aa12-6df0ad8d9f34', 0, 'Convert a JSON string into a JavaScript object'),
('1deb7a8f-8dfc-55f8-ad36-1645d35caab7', '4621ab63-3545-5e52-aa12-6df0ad8d9f34', 1, 'Style an element'),
('b1077e40-73bf-5357-aae2-3ed5705f02f4', '4621ab63-3545-5e52-aa12-6df0ad8d9f34', 2, 'Encrypt data'),
('0f76e9e8-d745-5d62-b822-982555caa5f1', '4621ab63-3545-5e52-aa12-6df0ad8d9f34', 3, 'Query a database'),
('37fb80b1-adff-513f-8ae3-8d15f81360a9', 'acd47587-3d65-5180-a21c-5e69a37c8bca', 0, 'Does not perform type coercion'),
('9ebd09ca-300f-5029-b2ab-7718933227e2', 'acd47587-3d65-5180-a21c-5e69a37c8bca', 1, 'Always returns false'),
('69bfa63b-2dc9-5d73-a86d-bc777a36e193', 'acd47587-3d65-5180-a21c-5e69a37c8bca', 2, 'Only works on strings'),
('aab18dc1-cb80-5a4e-8882-7ee3ceef0b13', 'acd47587-3d65-5180-a21c-5e69a37c8bca', 3, 'Encrypts values'),
('d0e19c35-f0c2-53d5-b996-82ae4324e658', '6c11c561-bc65-5bc4-898b-89645f5680d5', 0, 'Unexpected conversions can produce surprising results'),
('9956b889-7772-5247-8f6f-86a5428e1c57', '6c11c561-bc65-5bc4-898b-89645f5680d5', 1, 'It removes variables'),
('f3d85635-0374-59ea-92f5-2bac6576865f', '6c11c561-bc65-5bc4-898b-89645f5680d5', 2, 'It encrypts data'),
('a8c8f615-8c73-5134-a345-b1e6cb010c95', '6c11c561-bc65-5bc4-898b-89645f5680d5', 3, 'It disables the DOM'),
('7f94393a-1d23-5f86-8dbe-a737fc47489a', '8254be3b-3a87-5b6c-a4bd-a83c27d4be61', 0, 'HTTPS encryption for a domain'),
('10570ad6-1bb7-5794-b865-d78274fbed67', '8254be3b-3a87-5b6c-a4bd-a83c27d4be61', 1, 'Faster CSS'),
('5ed8dda3-2577-5e6c-b144-76cac375e9e9', '8254be3b-3a87-5b6c-a4bd-a83c27d4be61', 2, 'Database indexing'),
('04154933-75c0-5e2b-80c2-1a628395560d', '8254be3b-3a87-5b6c-a4bd-a83c27d4be61', 3, 'Image compression'),
('b7b64555-6545-5f23-99a3-097939be319b', '6d3b90ac-2056-5ce0-8d16-13808c3fdd61', 0, 'Route requests to backend services and handle TLS'),
('40a56dd5-4d30-5268-afdc-66f6e87ad120', '6d3b90ac-2056-5ce0-8d16-13808c3fdd61', 1, 'Replace the browser'),
('81c780c1-9a25-5956-8d0d-13698fa0ca24', '6d3b90ac-2056-5ce0-8d16-13808c3fdd61', 2, 'Compile JavaScript'),
('ad397558-57c9-5398-8e9c-63270ae8519a', '6d3b90ac-2056-5ce0-8d16-13808c3fdd61', 3, 'Design databases'),
('5b8fee56-c0f6-5b09-bc87-bf836f16971d', 'e58081dd-c10f-5fb1-bfa1-8db896174313', 0, 'It avoids service interruption for users during releases'),
('06de75f7-de81-58f7-ad32-9bdf45a19186', 'e58081dd-c10f-5fb1-bfa1-8db896174313', 1, 'It encrypts CSS'),
('9a361e3b-7981-5441-9c09-70d46b727248', 'e58081dd-c10f-5fb1-bfa1-8db896174313', 2, 'It removes testing'),
('cddf0e4a-959e-504d-8434-9f99b0c2788f', 'e58081dd-c10f-5fb1-bfa1-8db896174313', 3, 'It disables HTTPS'),
('6fa7c7b4-56bb-57b9-82f5-48a87bed31e6', '7f4a84dd-f794-5476-8bd6-c11763298cf6', 0, 'Expand iterable elements into places like arrays or calls'),
('1c3b4575-837a-5ff7-8329-0823854cc9ba', '7f4a84dd-f794-5476-8bd6-c11763298cf6', 1, 'Encrypt data'),
('dc0027a6-8fe7-5ca4-9f4d-284ffd7f16e9', '7f4a84dd-f794-5476-8bd6-c11763298cf6', 2, 'Style pages'),
('3de99685-07f1-5de2-a6ef-61699e056344', '7f4a84dd-f794-5476-8bd6-c11763298cf6', 3, 'Query databases'),
('6eb4cf2b-7cd9-53c9-bdc8-92efc5c04f7c', '9af43180-c4a0-59ac-b437-e2501abdecb9', 0, 'Extracting values from arrays or objects into variables'),
('fea4df79-56c9-5841-9692-811e4ef76650', '9af43180-c4a0-59ac-b437-e2501abdecb9', 1, 'Encrypting objects'),
('1e9fa70f-ecf9-55c5-a10e-e12fa7a8aa92', '9af43180-c4a0-59ac-b437-e2501abdecb9', 2, 'Styling variables'),
('774c6242-661f-5b3f-8b6b-68b758ce5e51', '9af43180-c4a0-59ac-b437-e2501abdecb9', 3, 'Compiling code'),
('52483b17-563b-58a6-a9da-3aa489ee0180', 'b03a9104-eaa6-52ae-8052-4c4d0b5a4653', 0, 'It coordinates asynchronous callbacks without blocking the main thread'),
('9d2af20e-4165-5c8d-926d-3ff2a821a271', 'b03a9104-eaa6-52ae-8052-4c4d0b5a4653', 1, 'It encrypts events'),
('6a6e66df-a4e1-5de5-abc8-a67db1387861', 'b03a9104-eaa6-52ae-8052-4c4d0b5a4653', 2, 'It styles elements'),
('1056a7e8-cc0c-557c-9574-de62fd530cbc', 'b03a9104-eaa6-52ae-8052-4c4d0b5a4653', 3, 'It removes the DOM'),
('56ebe15e-6ede-57b2-9a4b-6d299b84946d', 'd2607ac3-f76f-545c-a015-ed9558ea4620', 0, 'Authenticate a client to an API'),
('59ca69c3-cc46-5652-94ea-75066a54dd72', 'd2607ac3-f76f-545c-a015-ed9558ea4620', 1, 'Style pages'),
('480aa35c-7757-5a99-af45-5ba0c32f6f1e', 'd2607ac3-f76f-545c-a015-ed9558ea4620', 2, 'Encrypt CSS'),
('0f08536e-b7c3-5dbf-81ea-c7f4a3a6b331', 'd2607ac3-f76f-545c-a015-ed9558ea4620', 3, 'Compress images'),
('891d7c40-d4f6-5937-aa40-44a2a8a84473', 'ee3a48dc-f6aa-57b4-9520-a30d895bbcde', 0, 'A callback triggered by an event on another service'),
('0de03f98-cdca-51e0-85b8-78d2cbffda6b', 'ee3a48dc-f6aa-57b4-9520-a30d895bbcde', 1, 'A CSS selector'),
('424bceb0-d004-55c5-a623-415a3f32d9e3', 'ee3a48dc-f6aa-57b4-9520-a30d895bbcde', 2, 'A database table'),
('6cfd9623-df03-5d70-bb4e-94c068434fe6', 'ee3a48dc-f6aa-57b4-9520-a30d895bbcde', 3, 'A CPU register'),
('17287947-dd2b-517b-b284-624bf2758f2b', 'a670f076-7936-5df9-90f6-70c00c442f5e', 0, 'Excessive detail can leak sensitive information and aid attackers'),
('f00977e0-a106-5265-aa06-ce7773d37a27', 'a670f076-7936-5df9-90f6-70c00c442f5e', 1, 'It reduces CSS size'),
('3075021b-dd1f-52fe-8885-e872c1c63f57', 'a670f076-7936-5df9-90f6-70c00c442f5e', 2, 'It improves DNS'),
('8d1ec1c1-82bb-5013-b8d0-790ff4168939', 'a670f076-7936-5df9-90f6-70c00c442f5e', 3, 'It disables HTTP'),
('4866e454-de97-55fe-b387-e28d889da678', '23958188-ed8d-5c26-9448-1333163262a0', 0, 'Markup, styles and behavior for a UI piece'),
('ce499899-6921-5eee-aa30-1d80d5079f91', '23958188-ed8d-5c26-9448-1333163262a0', 1, 'Database rows'),
('10bd0771-4764-589c-be83-548d364ce03b', '23958188-ed8d-5c26-9448-1333163262a0', 2, 'Network routes'),
('f5aec6d1-4a84-5f87-abed-b35025bfd0c7', '23958188-ed8d-5c26-9448-1333163262a0', 3, 'CPU registers'),
('7ac7255b-93f6-58dd-bc16-9ccbff2ea8ff', '9f310f22-9686-5eab-a98b-40dbf79108c4', 0, 'Pass data from parent to child components'),
('febd7b82-2ba0-5593-b54c-2aa1505c333b', '9f310f22-9686-5eab-a98b-40dbf79108c4', 1, 'Encrypt data'),
('2f379b7d-cd69-5581-8027-4cd9a75d6cf3', '9f310f22-9686-5eab-a98b-40dbf79108c4', 2, 'Style databases'),
('0a3c706e-69d7-5b57-8c32-45bb36065353', '9f310f22-9686-5eab-a98b-40dbf79108c4', 3, 'Route packets'),
('220aaed8-e7d6-5c04-9959-f3722663c0a7', 'd2837a12-5084-5f50-9e4c-b77c223b6767', 0, 'Many components depend on shared state, making changes harder to trace'),
('a670de5d-129e-5527-85ed-ad3034e42ee7', 'd2837a12-5084-5f50-9e4c-b77c223b6767', 1, 'It removes CSS'),
('0c2882df-a62f-5dcf-b642-6620f17548d0', 'd2837a12-5084-5f50-9e4c-b77c223b6767', 2, 'It encrypts data'),
('d589c6ad-7a9d-5b5c-8b6e-e19650365e33', 'd2837a12-5084-5f50-9e4c-b77c223b6767', 3, 'It disables HTML'),
('14b26f25-8381-5afc-a2d4-12558353e393', 'fe3100c4-779e-56c5-92b5-2a867e451982', 0, 'Enforce consistent code style automatically'),
('ae9264b3-bb2c-52d0-bd0c-1393f29067cc', 'fe3100c4-779e-56c5-92b5-2a867e451982', 1, 'Encrypt code'),
('d661c57a-5fbe-567b-bea4-97237a7d24b3', 'fe3100c4-779e-56c5-92b5-2a867e451982', 2, 'Compress databases'),
('d675eece-cea4-5d77-98d8-7f43180969d0', 'fe3100c4-779e-56c5-92b5-2a867e451982', 3, 'Route packets'),
('8f60b3e3-1867-5961-9837-bc25f98f77ec', '6ee5aa00-f55c-5196-ad67-66008d0b0964', 0, 'A single repository containing multiple related projects'),
('099b3ee3-be36-5afb-b37a-a8cf3e63bd9a', '6ee5aa00-f55c-5196-ad67-66008d0b0964', 1, 'A database table'),
('19b53524-39a0-50cd-bfe5-00da55126120', '6ee5aa00-f55c-5196-ad67-66008d0b0964', 2, 'A CSS file'),
('2950c8a9-0c17-5331-b489-26ff869921fd', '6ee5aa00-f55c-5196-ad67-66008d0b0964', 3, 'A network protocol'),
('223d4a5e-c2db-5148-be4a-0a111de96439', '0c885b77-9f8e-5072-ac90-064002b7a712', 0, 'It ensures consistent results across environments and machines'),
('bb3949b0-8521-5aab-8dab-0ad4a0cb3a99', '0c885b77-9f8e-5072-ac90-064002b7a712', 1, 'It encrypts CSS'),
('c59fdf1e-7e75-59fc-a8a5-32347c4d475f', '0c885b77-9f8e-5072-ac90-064002b7a712', 2, 'It removes dependencies'),
('05d07c44-75c6-5e8e-aec5-982fd5e9437d', '0c885b77-9f8e-5072-ac90-064002b7a712', 3, 'It disables testing'),
('c83f7c87-1be4-5304-aca4-50df40f0938e', 'd3614c25-00bd-5dd9-aa9d-5567d47a2873', 0, 'Data entities and their relationships'),
('ccfae937-fde5-5a88-98d9-3e2cc5914a03', 'd3614c25-00bd-5dd9-aa9d-5567d47a2873', 1, 'CSS colors'),
('c5fc59fc-6137-5197-8da2-56833c090570', 'd3614c25-00bd-5dd9-aa9d-5567d47a2873', 2, 'Network packets'),
('47ae7867-2ccd-5dfb-8266-a9bf9573deb2', 'd3614c25-00bd-5dd9-aa9d-5567d47a2873', 3, 'CPU registers'),
('dca97dbd-5df1-5d41-98f0-4d480aef7ce9', '3ffb5d24-33f9-529c-b5d3-12ff56518637', 0, 'Return appropriate status codes and avoid leaking internals'),
('22709675-33c4-560d-8cf8-8c5d2243b34f', '3ffb5d24-33f9-529c-b5d3-12ff56518637', 1, 'Always return 200'),
('543edc32-a2e4-5693-a89a-71f1dbfa54d2', '3ffb5d24-33f9-529c-b5d3-12ff56518637', 2, 'Expose stack traces to users'),
('711b684b-de28-5910-9422-eb16ad8add1a', '3ffb5d24-33f9-529c-b5d3-12ff56518637', 3, 'Ignore errors'),
('178bc39a-5320-512d-b12b-e1c1edaaf0c7', '04724003-6ea9-50f7-b869-46affb04d05a', 0, 'Repeating the request has the same effect, improving reliability on retries'),
('c1cb007f-2222-5e83-b44d-039e74cc5103', '04724003-6ea9-50f7-b869-46affb04d05a', 1, 'It encrypts responses'),
('a114f735-bd07-5217-89c6-6b706a800d70', '04724003-6ea9-50f7-b869-46affb04d05a', 2, 'It removes authentication'),
('eaa4bbdb-f265-5af4-8d34-4db535c4bb8d', '04724003-6ea9-50f7-b869-46affb04d05a', 3, 'It disables HTTP'),
('9534a327-2a4a-57e7-a35b-c89215c32a1b', '712db274-96d0-56f6-a02f-d4f25e119aa3', 0, 'Interoperability across browsers and platforms'),
('447c566b-874e-5a26-83c1-8707af7307ae', '712db274-96d0-56f6-a02f-d4f25e119aa3', 1, 'Faster CPUs'),
('578c0e94-913e-59a8-9ece-28c074995baa', '712db274-96d0-56f6-a02f-d4f25e119aa3', 2, 'Smaller databases'),
('a2f573ed-fb3c-5b07-a567-7d54f1f154e4', '712db274-96d0-56f6-a02f-d4f25e119aa3', 3, 'Shorter cables'),
('be435d84-bc9b-50a7-86e1-903abaca129f', 'c7762899-07d5-5220-a719-b32025c6f8e1', 0, 'Faster first contentful paint and better SEO'),
('c96e149e-3ef2-5a28-b49d-f52c0d3808c1', 'c7762899-07d5-5220-a719-b32025c6f8e1', 1, 'No HTML needed'),
('14b85c3a-86e9-580b-84e0-63a3a1d95592', 'c7762899-07d5-5220-a719-b32025c6f8e1', 2, 'No CSS needed'),
('a8e0fe19-0b01-5b9d-91f8-95f67829847a', 'c7762899-07d5-5220-a719-b32025c6f8e1', 3, 'No server needed'),
('0cdd299e-71cd-5d67-ac69-8213f8b8630f', '192ed69f-2e6a-5776-b20d-eedc5d238be3', 0, 'It attaches client-side event handlers to server-rendered HTML'),
('4e592f77-5765-5feb-b2a6-1594d7772af1', '192ed69f-2e6a-5776-b20d-eedc5d238be3', 1, 'It encrypts HTML'),
('80473597-d9e3-5b9e-ac95-4232203ebec7', '192ed69f-2e6a-5776-b20d-eedc5d238be3', 2, 'It removes CSS'),
('1007f63d-3cc3-5ec9-8c0a-762c5afb7a1b', '192ed69f-2e6a-5776-b20d-eedc5d238be3', 3, 'It compresses images'),
('b476b24d-4f0d-5f91-8635-46e31c59c622', '4c19fed7-7384-5811-82c3-13e443489866', 0, 'Record events for debugging and monitoring'),
('af1b0a53-f34e-5471-9ebd-3020a92b9feb', '4c19fed7-7384-5811-82c3-13e443489866', 1, 'Style pages'),
('dfb99892-b7f9-52fd-ba1e-c78dd2b9e421', '4c19fed7-7384-5811-82c3-13e443489866', 2, 'Encrypt traffic'),
('b877b3eb-f000-53f0-af7f-40e1d688296e', '4c19fed7-7384-5811-82c3-13e443489866', 3, 'Compress images'),
('7d77ff74-239a-5120-87a1-e3f02b339489', '8a9a03c4-5627-506a-b421-bf220a94ca31', 0, 'Process long-running tasks asynchronously'),
('fbdcc522-2be6-5df8-b47a-3cca9d303fc8', '8a9a03c4-5627-506a-b421-bf220a94ca31', 1, 'Style elements'),
('64d461d1-7d78-52b0-bbd2-9119a975a1a1', '8a9a03c4-5627-506a-b421-bf220a94ca31', 2, 'Encrypt databases'),
('92630159-8086-5730-87c5-c76dc6926f63', '8a9a03c4-5627-506a-b421-bf220a94ca31', 3, 'Route packets'),
('2ad5a496-a9c4-5fc9-ba75-3db4b06c9a16', 'befc45ec-dd7a-5bd3-b9d8-85124d525da3', 0, 'Attackers can tamper with identifiers to access other users'' data'),
('d5070a13-6567-584c-ba32-70bcaabd14c8', 'befc45ec-dd7a-5bd3-b9d8-85124d525da3', 1, 'It slows CSS'),
('a193914f-00a4-5578-8cea-770bbaac8944', 'befc45ec-dd7a-5bd3-b9d8-85124d525da3', 2, 'It encrypts data'),
('1c174f0d-ecc8-561b-8c67-bd6b9893548c', 'befc45ec-dd7a-5bd3-b9d8-85124d525da3', 3, 'It disables HTTP'),
('77ba4906-2d32-584f-afc7-b6dd174388df', '6724e7f6-c606-53f8-b4f7-f5d37c574283', 0, 'Pass parameters to the server'),
('1fe7a158-3832-5fbb-8cbe-12bae5e6ff84', '6724e7f6-c606-53f8-b4f7-f5d37c574283', 1, 'Encrypt the URL'),
('ef5834d2-bdd1-5227-ac4c-dcb81b5b8723', '6724e7f6-c606-53f8-b4f7-f5d37c574283', 2, 'Style the page'),
('8e686b8b-b1f8-5b20-9147-c9a1aa7e7b10', '6724e7f6-c606-53f8-b4f7-f5d37c574283', 3, 'Compress data'),
('551f3878-3dc1-533c-957c-7a5af35ab1a9', '1360d36d-474b-52c0-a900-8775174bd0c6', 0, 'Store small pieces of client-side state'),
('b36de1f3-73d0-5a3c-ba03-c179ea995567', '1360d36d-474b-52c0-a900-8775174bd0c6', 1, 'Compile code'),
('24bcc3f5-4d7c-52d3-8f23-36671bbcbecc', '1360d36d-474b-52c0-a900-8775174bd0c6', 2, 'Encrypt databases'),
('abf7e58b-73be-5a58-97b6-9d380aec744d', '1360d36d-474b-52c0-a900-8775174bd0c6', 3, 'Route packets'),
('2e85a6d2-b13e-5f6c-b8a0-3b09230b96a0', 'db124a1d-0584-5a5f-b056-2e1f2b6ceb81', 0, 'URLs can be logged, cached and shared'),
('cdf90fc1-d59c-5845-9f75-0b939c5e8fa3', 'db124a1d-0584-5a5f-b056-2e1f2b6ceb81', 1, 'URLs are encrypted'),
('24560732-2a11-576c-bf6c-08ca43e05f57', 'db124a1d-0584-5a5f-b056-2e1f2b6ceb81', 2, 'URLs are never stored'),
('c8df76a1-3a12-5a61-9381-f31d816629f5', 'db124a1d-0584-5a5f-b056-2e1f2b6ceb81', 3, 'URLs cannot contain data'),
('8c7c1344-955d-5093-a343-047e0c90de80', '63f25c4c-6ae9-5b78-bf14-f46b5e2c7030', 0, 'Combine rows from related tables'),
('04aa1f0c-e3bb-55a0-a7fa-46438baf6b4d', '63f25c4c-6ae9-5b78-bf14-f46b5e2c7030', 1, 'Style pages'),
('e8a5e4b3-fde3-551d-9be6-737bc4a11f87', '63f25c4c-6ae9-5b78-bf14-f46b5e2c7030', 2, 'Encrypt data'),
('0161a5d7-4a33-50cf-a732-9fc7dc60f3ce', '63f25c4c-6ae9-5b78-bf14-f46b5e2c7030', 3, 'Compress images'),
('9dffed24-898b-5a26-90c5-7e80f3a493f7', '6a615417-139f-5eaf-b742-f9375fa7feae', 0, 'Reduce redundancy and improve integrity'),
('d909d414-5333-5666-8a37-e940d0159b2c', '6a615417-139f-5eaf-b742-f9375fa7feae', 1, 'Increase duplication'),
('d60593ba-a368-56d5-81b4-e343211b1104', '6a615417-139f-5eaf-b742-f9375fa7feae', 2, 'Remove indexes'),
('a3b12564-4eea-51cf-89e7-db97f306fdc7', '6a615417-139f-5eaf-b742-f9375fa7feae', 3, 'Encrypt tables'),
('46536f9c-83ab-5d32-8787-edbaf09370d8', '43223292-db22-54e4-94d2-65980e151e14', 0, 'It may require many joins to reconstruct data'),
('32946fa4-2820-5929-8656-6062983a9432', '43223292-db22-54e4-94d2-65980e151e14', 1, 'It removes all tables'),
('60316c6f-0f2b-5803-a613-a8c59dae27e5', '43223292-db22-54e4-94d2-65980e151e14', 2, 'It encrypts data'),
('f4e89739-22c7-5e26-95fc-fc6cd6aaa1f6', '43223292-db22-54e4-94d2-65980e151e14', 3, 'It disables SQL'),
('42f4326f-6099-536b-8bb1-552c4620fb7c', 'ea0ac2cb-9c06-5916-b829-de07ec6f735e', 0, 'Create a clickable control'),
('8e31ecf5-d05b-5864-85b1-6aa778f329ea', 'ea0ac2cb-9c06-5916-b829-de07ec6f735e', 1, 'Style text'),
('57e2a1f1-2fa3-5e2e-9272-2d3c161919c1', 'ea0ac2cb-9c06-5916-b829-de07ec6f735e', 2, 'Query databases'),
('fb298a8c-cfa6-52bc-afa1-ff133aa8e478', 'ea0ac2cb-9c06-5916-b829-de07ec6f735e', 3, 'Encrypt data'),
('b66d34f9-1461-53ea-b94a-579672ea79e4', '32729f29-b65e-5135-aa2c-43533109e8df', 0, '<article> and <section>'),
('45f283d8-c7e6-5670-a87e-1764fd81419d', '32729f29-b65e-5135-aa2c-43533109e8df', 1, '<font> and <center>'),
('5c778273-e9fd-51de-917c-60e4973d98ca', '32729f29-b65e-5135-aa2c-43533109e8df', 2, '<table> only'),
('2f9ceeea-e9af-5a58-a74d-3cf09edaf5c4', '32729f29-b65e-5135-aa2c-43533109e8df', 3, '<script> only'),
('61513286-56db-5eeb-8f72-5e5490325f0a', 'd25f4ce3-bfcb-5687-9ac0-d94b77986770', 0, 'It improves document structure and accessibility navigation'),
('727d4b36-d99c-5d58-b2d3-a33e4ec0fe2c', 'd25f4ce3-bfcb-5687-9ac0-d94b77986770', 1, 'It encrypts content'),
('f615d31b-c5d7-5bd0-a099-21e41487db9d', 'd25f4ce3-bfcb-5687-9ac0-d94b77986770', 2, 'It compresses data'),
('49a42ffb-7bd1-5e24-b945-a9e41646e93c', 'd25f4ce3-bfcb-5687-9ac0-d94b77986770', 3, 'It routes packets'),
('3ae72b75-46fa-5340-8b18-f58e72e75ee8', 'b473ffa1-3562-5523-819e-8a23b5528fc6', 0, 'Guess credentials by trying many combinations'),
('748ee6ca-0bba-5224-ad91-fc29cb05c35e', 'b473ffa1-3562-5523-819e-8a23b5528fc6', 1, 'Style pages'),
('67e14d87-ab85-5ea1-abc8-9f46eae61b17', 'b473ffa1-3562-5523-819e-8a23b5528fc6', 2, 'Compress images'),
('2324b8f2-35dc-53a6-bb25-a1f852713d60', 'b473ffa1-3562-5523-819e-8a23b5528fc6', 3, 'Index databases'),
('5cafc7ad-9e7a-53cc-997b-0842a96ed597', '8e49e9c0-2037-5d61-93e2-9783467ad228', 0, 'Brute-force attacks'),
('fee9a26f-98f4-5475-98f5-9617a3e4def3', '8e49e9c0-2037-5d61-93e2-9783467ad228', 1, 'CSS errors'),
('bf218dfe-7aa3-5edf-92a4-2373266da5cb', '8e49e9c0-2037-5d61-93e2-9783467ad228', 2, 'Image bloat'),
('b75a0428-c375-5b48-aa27-e7c8c5df4987', '8e49e9c0-2037-5d61-93e2-9783467ad228', 3, 'DNS failures'),
('ff07e42e-b0c9-5a68-b1b9-a18fdc62d578', '6778e27a-ccfd-5e3d-b01b-5cfec88c108c', 0, 'Multiple layers reduce the chance a single failure compromises the system'),
('e39d86dd-e461-5b1a-9003-13a7f011ca25', '6778e27a-ccfd-5e3d-b01b-5cfec88c108c', 1, 'One control is always enough'),
('659d15da-7dfe-557a-8129-b21fd1699281', '6778e27a-ccfd-5e3d-b01b-5cfec88c108c', 2, 'Security is only a frontend concern'),
('9e2d3bcf-0eb8-5fcb-86e1-e1f7ab66f440', '6778e27a-ccfd-5e3d-b01b-5cfec88c108c', 3, 'HTTPS replaces all controls'),
('d223c63d-170a-5882-a2ce-922498a0c9bd', '00beb126-d037-5d23-9cde-81631440219e', 0, 'Space outside an element''s border'),
('838c570a-3a27-5827-844c-393dd1fa3b0a', '00beb126-d037-5d23-9cde-81631440219e', 1, 'Text color'),
('b5ab5dea-2e84-54c0-b32d-b702a09e0742', '00beb126-d037-5d23-9cde-81631440219e', 2, 'Database rows'),
('862c8e28-99ba-5183-b46f-0eab29c7799b', '00beb126-d037-5d23-9cde-81631440219e', 3, 'CPU registers'),
('dc481593-2989-57de-8c0d-6e8c3ebf39a9', 'd21c4dec-f2a5-55a2-a7a9-61b7cc28a3e4', 0, 'Stacking order of positioned elements'),
('36a91595-7ec6-522a-a5d2-612ed9bdd3f9', 'd21c4dec-f2a5-55a2-a7a9-61b7cc28a3e4', 1, 'Database index order'),
('5a93b9ed-d5ec-540b-b415-3a115e09725c', 'd21c4dec-f2a5-55a2-a7a9-61b7cc28a3e4', 2, 'Network packet order'),
('99df8bb7-9139-5f96-a725-47c824cb5d7e', 'd21c4dec-f2a5-55a2-a7a9-61b7cc28a3e4', 3, 'CPU instruction order'),
('5e5ff7e6-4035-5240-be2c-80ff6df4d74f', '6a3ebe1b-3ab8-5338-9c72-1bcae5291fc1', 0, 'Adjacent vertical margins may combine into a single margin'),
('f5ab323b-85fc-57d1-8d80-16ad19ed6e6d', '6a3ebe1b-3ab8-5338-9c72-1bcae5291fc1', 1, 'Margins are ignored'),
('cbd96def-5cc5-5dc8-917a-2107f75de326', '6a3ebe1b-3ab8-5338-9c72-1bcae5291fc1', 2, 'Margins are always zero'),
('f9575424-46a1-5786-80e7-e3fc4d1aa8c2', '6a3ebe1b-3ab8-5338-9c72-1bcae5291fc1', 3, 'Margins encrypt elements'),
('54a75e66-d3e6-5d6d-932b-03f0292e6a8f', '2f85073b-c7e8-550f-9fa9-508b324fcd47', 0, 'Reuse previously downloaded resources'),
('f8958d70-b0c0-5841-b076-86a12d8e85a4', '2f85073b-c7e8-550f-9fa9-508b324fcd47', 1, 'Encrypt requests'),
('148efaea-dbf2-53b7-8cd1-ca6eeba96407', '2f85073b-c7e8-550f-9fa9-508b324fcd47', 2, 'Style pages'),
('743400e2-fe2c-5ba9-b29f-d2d4dd113e83', '2f85073b-c7e8-550f-9fa9-508b324fcd47', 3, 'Compress databases')
ON CONFLICT (id) DO UPDATE SET
  option_text = EXCLUDED.option_text;

INSERT INTO question_options (id, question_id, option_order, option_text)
VALUES
('a30bd6a7-0230-535f-976d-02eb469a292f', 'e077407b-6ea4-59e6-9e03-8e3bdfdda52b', 0, 'Latency by serving from nearby edge locations'),
('bef77d16-c534-5e30-9dea-98f280d8e774', 'e077407b-6ea4-59e6-9e03-8e3bdfdda52b', 1, 'Code size'),
('68273233-ef60-5904-a5d0-fffdeca827fb', 'e077407b-6ea4-59e6-9e03-8e3bdfdda52b', 2, 'Database rows'),
('b9f1cace-90a7-5ca8-a800-299fb5cfbde3', 'e077407b-6ea4-59e6-9e03-8e3bdfdda52b', 3, 'CPU registers'),
('6dc42452-ed03-5d3d-924a-21481a1fa79a', '740f0788-9080-5c1a-bb40-fad35b873b72', 0, 'Connection overhead and browser limits reduce efficiency'),
('d97a9bcf-0658-52cb-bee6-e0f1e47fb519', '740f0788-9080-5c1a-bb40-fad35b873b72', 1, 'They encrypt data'),
('fa32faf1-f963-5bcd-840a-0e417a59edcf', '740f0788-9080-5c1a-bb40-fad35b873b72', 2, 'They remove headers'),
('f38818df-1cb2-5622-bd54-fcbb13e2ddab', '740f0788-9080-5c1a-bb40-fad35b873b72', 3, 'They disable DNS'),
('bbcc2ed1-77c4-532b-a6c7-5b2e58783f0d', '3a280474-cce0-5f26-9b78-a0c0516f5fe2', 0, 'A viewport width where layout changes'),
('948f1723-098b-5c0d-aa9f-8ea7305e9a28', '3a280474-cce0-5f26-9b78-a0c0516f5fe2', 1, 'A database row'),
('2f434fcf-8c03-5a86-ad97-14df34f53a60', '3a280474-cce0-5f26-9b78-a0c0516f5fe2', 2, 'A network packet'),
('9339ee95-b93c-5f79-8cc6-e7c95aabc369', '3a280474-cce0-5f26-9b78-a0c0516f5fe2', 3, 'A CPU register'),
('795e586f-4548-5056-9478-0112c02afc22', '7940c2d9-11dd-54a5-9f9e-cfcf024ad240', 0, 'Percentage or fractional widths'),
('4527fcea-8ed8-5b3e-9beb-b5fbbc26dbd9', '7940c2d9-11dd-54a5-9f9e-cfcf024ad240', 1, 'Only fixed pixels'),
('0d69fce1-bee8-526b-a0d3-e2aea4201b5e', '7940c2d9-11dd-54a5-9f9e-cfcf024ad240', 2, 'Only tables'),
('300e47fd-6307-5423-b8ff-7f33f0d09263', '7940c2d9-11dd-54a5-9f9e-cfcf024ad240', 3, 'Only absolute positioning'),
('9f432403-a69e-5f62-8d36-5749bcd69a6f', 'c4c04cff-a0c3-505d-901d-261ee703533f', 0, 'To serve appropriately sized images for different devices'),
('d900f1f8-29af-54d5-9845-e0a1926a0569', 'c4c04cff-a0c3-505d-901d-261ee703533f', 1, 'To encrypt images'),
('1286dda4-4f20-5847-b234-dbefc943c01e', 'c4c04cff-a0c3-505d-901d-261ee703533f', 2, 'To compress databases'),
('7448d69d-86b8-50fe-81a2-f55f757f104d', 'c4c04cff-a0c3-505d-901d-261ee703533f', 3, 'To style buttons'),
('738f3746-8ab7-52e6-aa45-ccef72731993', 'b3a21e09-d895-5e03-b09d-5fced5ec2c95', 0, 'A code style or potential correctness issue'),
('989783a0-d5f2-5662-8a28-9f24898ef002', 'b3a21e09-d895-5e03-b09d-5fced5ec2c95', 1, 'A database failure'),
('304fa7ee-de3f-5018-a80b-72a86788f7ff', 'b3a21e09-d895-5e03-b09d-5fced5ec2c95', 2, 'A network outage'),
('7db50928-9c75-51c9-a4cc-088553fa50bf', 'b3a21e09-d895-5e03-b09d-5fced5ec2c95', 3, 'A CPU fault'),
('53a9384c-f3fa-51cd-9f90-3b79fdf59953', '1739d918-fb24-570a-bfb7-0726cf1adffc', 0, 'Interactions between components or services'),
('bb5f85ec-8c99-5d1e-973f-6d12ad41b420', '1739d918-fb24-570a-bfb7-0726cf1adffc', 1, 'Only CSS colors'),
('f493519e-844c-5d1d-91ac-efc89ee3d728', '1739d918-fb24-570a-bfb7-0726cf1adffc', 2, 'Only hardware'),
('c46699e7-891e-58bc-87b2-aea88fe983b5', '1739d918-fb24-570a-bfb7-0726cf1adffc', 3, 'Only DNS'),
('ca45f9e6-3d98-541b-95e7-5d7ef8e142e2', '233adc56-6dc7-5090-92b4-b623e28a0838', 0, 'It prevents shared state from causing unreliable results'),
('a64414ee-3317-5453-995f-74f322761841', '233adc56-6dc7-5090-92b4-b623e28a0838', 1, 'It encrypts tests'),
('3d68fd5c-cc69-5702-a66b-c5ded9988147', '233adc56-6dc7-5090-92b4-b623e28a0838', 2, 'It removes assertions'),
('bd5f872c-9518-56ff-bb5c-57fac7e44a15', '233adc56-6dc7-5090-92b4-b623e28a0838', 3, 'It disables CI'),
('66d9ac90-3927-5e94-a14b-2c52b1fedfe2', 'ab903488-2e15-5b72-87e4-2d59b33d3e62', 0, 'Key-value pairs'),
('d505cd85-25f4-5de4-9ac4-12d19d8dfe82', 'ab903488-2e15-5b72-87e4-2d59b33d3e62', 1, 'Only numbers'),
('0d4ef6e2-d90b-5d5b-a6be-bdea523216b4', 'ab903488-2e15-5b72-87e4-2d59b33d3e62', 2, 'Only strings'),
('9da24736-ee92-5179-8ed0-497a9748cd76', 'ab903488-2e15-5b72-87e4-2d59b33d3e62', 3, 'Only functions'),
('fd870a74-475c-56e1-9b21-8bfbaeeffccb', '37fb0382-4b63-564b-bb78-8c5f17e46a90', 0, 'A new array with transformed elements'),
('0855a138-e104-5106-838f-016f6b5fcf04', '37fb0382-4b63-564b-bb78-8c5f17e46a90', 1, 'The original array mutated'),
('6b56b34b-ca3b-5dfd-a938-684b0586308c', '37fb0382-4b63-564b-bb78-8c5f17e46a90', 2, 'A database row'),
('f58f9216-4cd2-5556-9d23-ee6e97834204', '37fb0382-4b63-564b-bb78-8c5f17e46a90', 3, 'A CSS class'),
('00e25006-9903-52c2-a070-0cb402e246e1', '6805866f-6a0a-5ae2-b0a4-aeb7cccf81dc', 0, 'Its value depends on how a function is called'),
('c994675d-6a10-5138-9c05-95ba416faafd', '6805866f-6a0a-5ae2-b0a4-aeb7cccf81dc', 1, 'It is always global'),
('77609a1f-5d89-501b-92d2-739e9cefdb0d', '6805866f-6a0a-5ae2-b0a4-aeb7cccf81dc', 2, 'It is always undefined'),
('709202bb-a64e-5feb-84a8-9492f353e918', '6805866f-6a0a-5ae2-b0a4-aeb7cccf81dc', 3, 'It is a CSS property'),
('2850eb3f-e80a-5ef3-84f4-623ea4c68c8d', '295a425e-7eec-5071-8f6c-d291b807958f', 0, 'Test changes before production release'),
('e458659a-ff20-5d20-875e-2ccd9dce004b', '295a425e-7eec-5071-8f6c-d291b807958f', 1, 'Replace production permanently'),
('ac6699ca-2363-5e98-91a9-391b46e02784', '295a425e-7eec-5071-8f6c-d291b807958f', 2, 'Encrypt databases'),
('760e00c7-1146-59e2-9f4f-3d4f33305782', '295a425e-7eec-5071-8f6c-d291b807958f', 3, 'Style pages'),
('4b7e3ff8-9945-514d-9323-c1fe0b4baccf', '75f2fa79-1186-5d21-8dfa-936ec140e693', 0, 'Separating configuration from code'),
('689ebebb-8f76-5871-a285-79bfd1ba10d1', '75f2fa79-1186-5d21-8dfa-936ec140e693', 1, 'Encrypting CSS'),
('56c4ce90-c01e-5483-870f-768f0d49ce95', '75f2fa79-1186-5d21-8dfa-936ec140e693', 2, 'Styling pages'),
('1d9cb475-c3f1-55d5-9489-d2de720a6612', '75f2fa79-1186-5d21-8dfa-936ec140e693', 3, 'Routing packets'),
('7d1441ca-133c-581c-a57a-0efdce97b03f', 'dae29646-534b-513e-aceb-e3e92b77da11', 0, 'Failures can be reverted quickly to restore service'),
('c55d3aec-8806-57c9-8341-50b4f121ac50', 'dae29646-534b-513e-aceb-e3e92b77da11', 1, 'Rollbacks encrypt data'),
('36f5b2e7-bb9b-5217-806c-ae42f23cf3da', 'dae29646-534b-513e-aceb-e3e92b77da11', 2, 'Rollbacks remove tests'),
('3ace817f-f7f9-5bd0-a337-b9a851889c8e', 'dae29646-534b-513e-aceb-e3e92b77da11', 3, 'Rollbacks disable HTTPS'),
('dee04533-d60e-59a6-b634-224b75b36cfa', 'ecd569bb-97f5-5c04-aa44-66d8904b5cf3', 0, 'Encapsulating and exporting code for reuse'),
('798c3cc9-82b8-5912-ba6c-41e2fd48be95', 'ecd569bb-97f5-5c04-aa44-66d8904b5cf3', 1, 'Styling pages'),
('fd6d233e-ed26-5bf1-ae83-cd53d54e10de', 'ecd569bb-97f5-5c04-aa44-66d8904b5cf3', 2, 'Encrypting data'),
('cb0b3d75-6dd3-5190-879c-f8493f60ddfe', 'ecd569bb-97f5-5c04-aa44-66d8904b5cf3', 3, 'Routing packets'),
('9128f131-25fe-516c-a456-376b1660ce79', 'ad151b2a-07df-591c-a991-71b1f036eefb', 0, 'Accumulate values into a single result'),
('94e853b2-656d-53aa-91f4-6b410216e32d', 'ad151b2a-07df-591c-a991-71b1f036eefb', 1, 'Encrypt arrays'),
('63254230-5cd7-55c1-93b0-16d94dffa4ce', 'ad151b2a-07df-591c-a991-71b1f036eefb', 2, 'Style elements'),
('71c9dff2-dfe3-556c-99a6-d8988c828c4d', 'ad151b2a-07df-591c-a991-71b1f036eefb', 3, 'Query databases'),
('aeb311df-3090-5f8e-8c04-e648c15a4a3e', 'b32fcafb-5921-59be-8a63-4c32b13f8499', 0, 'References to unused objects may prevent garbage collection'),
('2602855a-3f5b-5684-acd7-6328d4f3daac', 'b32fcafb-5921-59be-8a63-4c32b13f8499', 1, 'JavaScript has no memory'),
('d9e73d55-3caa-5f4d-9bef-9ae4f8afe71d', 'b32fcafb-5921-59be-8a63-4c32b13f8499', 2, 'Objects are never allocated'),
('e86442ad-9be1-5218-a23e-f578d36b0cbd', 'b32fcafb-5921-59be-8a63-4c32b13f8499', 3, 'The DOM is static'),
('1c097b3d-cf44-5735-9c6c-378e3676a656', '6fc60e3d-4b0e-5d68-ba71-a47fa9a896fd', 0, 'Retrieve a resource'),
('595b46a5-c731-5866-b63e-783afd5af4bd', '6fc60e3d-4b0e-5d68-ba71-a47fa9a896fd', 1, 'Delete a resource'),
('467f4771-61bc-56fc-9133-b6bdc122b087', '6fc60e3d-4b0e-5d68-ba71-a47fa9a896fd', 2, 'Create a resource'),
('0e713352-0007-5611-a0f0-0f6661cc7033', '6fc60e3d-4b0e-5d68-ba71-a47fa9a896fd', 3, 'Encrypt a resource'),
('11426f95-e4a8-50f7-8f91-b41fa7af6d53', '3527ca66-4969-5f98-9f1c-3404e85a7108', 0, 'Submit data to create or update a resource'),
('74d35bcd-48aa-5c75-8b8a-4aa226bfeba3', '3527ca66-4969-5f98-9f1c-3404e85a7108', 1, 'Retrieve a resource'),
('e8c4fe05-3554-5994-8979-707a784596d9', '3527ca66-4969-5f98-9f1c-3404e85a7108', 2, 'Delete a resource'),
('cd6d5618-80f0-53f3-9bea-b30756f3f862', '3527ca66-4969-5f98-9f1c-3404e85a7108', 3, 'Encrypt a resource'),
('e7ba2a95-8dd1-5530-a4c9-297f98d7bd6c', '0594dd5c-44e7-5bdb-af1d-184d96424756', 0, 'It limits response size and improves performance'),
('162f4c2d-2fee-544a-997f-2f90ee2199fa', '0594dd5c-44e7-5bdb-af1d-184d96424756', 1, 'It encrypts responses'),
('2eb33925-9585-5c0a-8b8a-c2a3daa85203', '0594dd5c-44e7-5bdb-af1d-184d96424756', 2, 'It removes authentication'),
('f451d565-c2a8-5097-8421-38e733b2a117', '0594dd5c-44e7-5bdb-af1d-184d96424756', 3, 'It disables HTTP'),
('98e64b1a-bbaa-55dc-9b28-54bd2c0fadac', '4c691d44-61d4-548b-bbb7-d47541f44c0c', 0, 'Map URLs to views in a client-side app'),
('f917e918-e10a-5838-9adf-d1e683734bfc', '4c691d44-61d4-548b-bbb7-d47541f44c0c', 1, 'Encrypt URLs'),
('ea4c40e6-6907-573c-9477-e289a6ba1760', '4c691d44-61d4-548b-bbb7-d47541f44c0c', 2, 'Style pages'),
('5720fe44-2650-5bee-b504-8116639d665b', '4c691d44-61d4-548b-bbb7-d47541f44c0c', 3, 'Compress images'),
('8b910bb2-e257-5fba-9521-62134bbb11b1', '5efec5c6-df08-5076-bda3-f30189df9815', 0, 'Run logic at specific component stages'),
('e0b6ccb4-09bd-5a38-b811-951b370e102c', '5efec5c6-df08-5076-bda3-f30189df9815', 1, 'Encrypt components'),
('c250f440-2255-5cdc-9d22-6f1789bcaf82', '5efec5c6-df08-5076-bda3-f30189df9815', 2, 'Style databases'),
('c89e067b-5208-54b9-8ae5-58daa3c106b4', '5efec5c6-df08-5076-bda3-f30189df9815', 3, 'Route packets'),
('d4cc97bd-3b9d-57b5-bd7d-634f4ca26adb', 'f0c4fff3-1f9a-5b80-98e8-7799d9a7a2df', 0, 'More components increase reconciliation and render work'),
('751c2fef-cd66-5cbd-b9e5-14e2955d672b', 'f0c4fff3-1f9a-5b80-98e8-7799d9a7a2df', 1, 'They encrypt CSS'),
('0fae6920-0dc4-5899-bd69-56b4662bde2a', 'f0c4fff3-1f9a-5b80-98e8-7799d9a7a2df', 2, 'They remove the DOM'),
('055406c1-84bb-505a-8a0b-b881b3b8a620', 'f0c4fff3-1f9a-5b80-98e8-7799d9a7a2df', 3, 'They disable JavaScript'),
('bf8e8cb0-10aa-53e9-86f8-3f379cf296cf', '71494071-ec47-5c15-b934-6af9bd97db67', 0, 'Run checks before committing code'),
('9c9a6274-d2a4-55bd-af62-e2bba2952bae', '71494071-ec47-5c15-b934-6af9bd97db67', 1, 'Encrypt commits'),
('5b34ce7b-e99c-5bcc-ab7f-cc83622d3546', '71494071-ec47-5c15-b934-6af9bd97db67', 2, 'Style pages'),
('684969af-4e2e-5dfe-bf63-0da8b84850a2', '71494071-ec47-5c15-b934-6af9bd97db67', 3, 'Compress images'),
('9f70433f-3c56-5274-88f9-9b589704b83c', 'c239bb04-4b38-5919-bfe8-fec7dd4ad501', 0, 'Compatibility expectations across releases'),
('c8d8244f-99d2-57f1-8578-5ed72a34a5cd', 'c239bb04-4b38-5919-bfe8-fec7dd4ad501', 1, 'CSS colors'),
('024abc2d-f116-5837-a4b6-3e5df533308b', 'c239bb04-4b38-5919-bfe8-fec7dd4ad501', 2, 'Database rows'),
('6f366f0c-e2f7-51fb-8a00-1c88b5575905', 'c239bb04-4b38-5919-bfe8-fec7dd4ad501', 3, 'Network routes'),
('1ded35a5-0a57-5d98-a348-4bfbf0a4af72', '47c8ec54-6734-5162-95d5-b68655ac652c', 0, 'Updates can introduce breaking changes that go undetected'),
('dbe112de-3d4d-5d91-893c-38016d8956e0', '47c8ec54-6734-5162-95d5-b68655ac652c', 1, 'Updates never change behavior'),
('52e5fa00-dd8f-553b-b847-af3af28dcd5a', '47c8ec54-6734-5162-95d5-b68655ac652c', 2, 'Tests are unnecessary'),
('c8ad30e2-0f40-570c-aca4-6eea909ef191', '47c8ec54-6734-5162-95d5-b68655ac652c', 3, 'Dependencies are static'),
('36aefb29-b4ca-576d-8871-a45f1b8de5c5', '10da0e2f-359f-5806-99f9-4dc365a7161e', 0, 'Handles requests and coordinates responses'),
('de4c5039-2fdd-5a42-ba90-fb90a7cc7c20', '10da0e2f-359f-5806-99f9-4dc365a7161e', 1, 'Styles pages'),
('9e9cb7dc-f46d-5bc9-903e-87a1966c741f', '10da0e2f-359f-5806-99f9-4dc365a7161e', 2, 'Encrypts CSS'),
('9452f789-b489-5e47-93ad-c61be487781a', '10da0e2f-359f-5806-99f9-4dc365a7161e', 3, 'Compresses images'),
('bb128905-e3d9-5b6e-8d8b-4d0f24392a41', 'f77df41b-41bc-5a4a-9f1a-9cd761048286', 0, 'On the server before processing data'),
('00e51899-b135-5219-b3b7-26f4050841ef', 'f77df41b-41bc-5a4a-9f1a-9cd761048286', 1, 'Only in CSS'),
('d572ba6e-45f2-5ec6-a28a-b8b98a6e211f', 'f77df41b-41bc-5a4a-9f1a-9cd761048286', 2, 'Only in the browser'),
('a07f3b3b-9d1c-53ec-bf44-03a9420a9853', 'f77df41b-41bc-5a4a-9f1a-9cd761048286', 3, 'Never'),
('9b30b2c5-61ff-5852-8165-56f0238973cc', '8e62453e-0757-56b0-a894-05ea10519b51', 0, 'Partial failures should not take down the entire system'),
('05323ca4-f3b5-5172-8f6f-b162f60cb9fe', '8e62453e-0757-56b0-a894-05ea10519b51', 1, 'It encrypts CSS'),
('adeb54aa-7d4c-58ca-b00b-8c35844d7bb4', '8e62453e-0757-56b0-a894-05ea10519b51', 2, 'It removes databases'),
('d719a47f-c933-5cd1-9f7d-fc52d3839be4', '8e62453e-0757-56b0-a894-05ea10519b51', 3, 'It disables HTTP'),
('e9454d64-c5da-5720-8ae4-231ad245e565', 'c21788e7-c3b2-54c8-8b43-086823c6a5fa', 0, 'Convert visitors toward a specific action'),
('c21c8741-35f1-5826-8916-d7df410e5409', 'c21788e7-c3b2-54c8-8b43-086823c6a5fa', 1, 'Store database records'),
('3eb6c1b7-843c-58a5-9c35-2ea85d893753', 'c21788e7-c3b2-54c8-8b43-086823c6a5fa', 2, 'Compile JavaScript'),
('9b62ec11-5fa0-56b0-9636-e162035b21fb', 'c21788e7-c3b2-54c8-8b43-086823c6a5fa', 3, 'Route network packets'),
('3e08908e-0846-5d70-8537-695541cb0ae5', '5454f1dc-b128-52f8-aa6a-fb87c8715490', 0, 'Make content usable by people with diverse abilities'),
('f55f470d-6f70-5eb2-b493-00f445caf083', '5454f1dc-b128-52f8-aa6a-fb87c8715490', 1, 'Encrypt all pages'),
('644e40c9-6d3b-529b-a1de-0c69fc20cda2', '5454f1dc-b128-52f8-aa6a-fb87c8715490', 2, 'Remove CSS'),
('16c5043f-ac3f-5c03-99a6-960c98f688f7', '5454f1dc-b128-52f8-aa6a-fb87c8715490', 3, 'Disable JavaScript'),
('736c9da8-29c2-5fc7-a95f-577922fee46f', '35b1ac97-eb25-56bf-93c7-e768d92ad766', 0, 'Faster navigation after load but slower initial render'),
('55e8478f-5813-5c9e-9f02-b38958b94dc4', '35b1ac97-eb25-56bf-93c7-e768d92ad766', 1, 'No HTML support'),
('4f435b2b-5190-56e2-8f2a-0e24eed6659e', '35b1ac97-eb25-56bf-93c7-e768d92ad766', 2, 'No CSS support'),
('89369331-7dac-5f68-8cc1-4b7c5efd5a31', '35b1ac97-eb25-56bf-93c7-e768d92ad766', 3, 'No server needed'),
('002fdf89-1cb9-5d36-a009-cc7f4345654b', '9eea970c-ec6d-57f5-8584-85df337b7e48', 0, 'Core functionality works even when advanced features are unavailable'),
('24977b05-3fa9-5ae1-aa22-fc5afaae5d40', '9eea970c-ec6d-57f5-8584-85df337b7e48', 1, 'It requires the newest browser'),
('860f136c-3928-5c98-a555-b3233af6089a', '9eea970c-ec6d-57f5-8584-85df337b7e48', 2, 'It removes fallbacks'),
('81942fe5-2e56-55dd-8850-aab3ebcd6ad8', '9eea970c-ec6d-57f5-8584-85df337b7e48', 3, 'It disables HTML'),
('b9876dcd-c392-56f1-a9b2-8b16abe7ede3', '178de058-4462-5024-afe4-5ca945e63722', 0, 'Whether a user may perform an action'),
('70eea865-3d8c-5592-81b7-0b41a009d0f1', '178de058-4462-5024-afe4-5ca945e63722', 1, 'CSS colors'),
('c4ab510d-8562-546e-8649-0690b6110cdc', '178de058-4462-5024-afe4-5ca945e63722', 2, 'Image resolution'),
('d2bf6535-32dc-5f7d-afbf-a59bdf537f03', '178de058-4462-5024-afe4-5ca945e63722', 3, 'Network latency'),
('fd898ef2-2a0a-5cb6-9faa-d282d0b8c574', 'a8f6dd8a-fa28-5eea-aad0-5746ca1dcfb6', 0, 'Abuse and denial-of-service style floods'),
('1a11fd8c-e439-505a-bde2-e98d522593ab', 'a8f6dd8a-fa28-5eea-aad0-5746ca1dcfb6', 1, 'CSS errors'),
('d08e82a2-cef7-5d41-b89d-e828f94c3bf5', 'a8f6dd8a-fa28-5eea-aad0-5746ca1dcfb6', 2, 'Image bloat'),
('90787c0a-06d8-5d98-8baa-14d56bfab1fa', 'a8f6dd8a-fa28-5eea-aad0-5746ca1dcfb6', 3, 'DNS failures'),
('c56d47be-ca79-5cf2-97b2-ecbc597b465b', 'b21d560c-8cdc-580e-9509-b748a4e7b800', 0, 'Retries after failures should not duplicate side effects'),
('10265185-6133-55a2-ae06-2996ab423352', 'b21d560c-8cdc-580e-9509-b748a4e7b800', 1, 'They encrypt data'),
('ab5015a4-cc3c-5708-b83d-3d1e171fb352', 'b21d560c-8cdc-580e-9509-b748a4e7b800', 2, 'They remove queues'),
('84790c76-305c-5d8f-8451-80216024d89d', 'b21d560c-8cdc-580e-9509-b748a4e7b800', 3, 'They disable HTTP'),
('904ccd29-28c5-5d1c-bd83-7e5df88a5638', '5547ceac-cd17-5047-890e-c5c443a94956', 0, 'The resource data or message content'),
('6b968683-6258-54dc-aceb-80a6154ac5bd', '5547ceac-cd17-5047-890e-c5c443a94956', 1, 'Only status codes'),
('c36aab1d-8912-52b2-a0f3-ea742913126a', '5547ceac-cd17-5047-890e-c5c443a94956', 2, 'Only headers'),
('920d54f1-caa4-5856-b493-42dc6ffe9f16', '5547ceac-cd17-5047-890e-c5c443a94956', 3, 'Only DNS records'),
('92143b07-6f8e-5121-a024-5bd4b2adb919', '2163dac4-77d2-52a0-87e4-c1bf4980e7cf', 0, 'QUIC rather than TCP'),
('2c784e89-6b61-5178-a3db-5f1f081e1930', '2163dac4-77d2-52a0-87e4-c1bf4980e7cf', 1, 'Only UDP without encryption'),
('af9c9e9e-9835-5e30-9ae6-319823957a9b', '2163dac4-77d2-52a0-87e4-c1bf4980e7cf', 2, 'Only FTP'),
('4841d7c5-543b-55da-9b47-1cf7e5fb4fc5', '2163dac4-77d2-52a0-87e4-c1bf4980e7cf', 3, 'Only SMTP'),
('888ff649-31c0-5431-b44b-28da064c26d3', '938e3e08-b3cd-5a5c-92cf-0408378aebd0', 0, 'Clients reuse responses, reducing repeated requests to the server'),
('3780cd29-f2f8-5133-bbbb-3a35e6cbdca5', '938e3e08-b3cd-5a5c-92cf-0408378aebd0', 1, 'It encrypts responses'),
('40071454-4fb6-54e6-a7dd-b2f25e2228cb', '938e3e08-b3cd-5a5c-92cf-0408378aebd0', 2, 'It removes headers'),
('7c624e69-2802-5b4e-96b4-eb0fce5645a7', '938e3e08-b3cd-5a5c-92cf-0408378aebd0', 3, 'It disables DNS'),
('9f2e3bb1-6b55-5935-b4b8-f50633090790', 'f285947b-b94c-50b8-bd82-f721a9f86819', 0, 'A stored query presented as a virtual table'),
('2949633e-3cbe-540f-a852-60dc74cc589d', 'f285947b-b94c-50b8-bd82-f721a9f86819', 1, 'A CSS rule'),
('c0bc905a-8ea2-5f1d-a630-a29471e6c5a5', 'f285947b-b94c-50b8-bd82-f721a9f86819', 2, 'A network route'),
('16d8f262-2a0b-5ebe-946d-c00efd54340d', 'f285947b-b94c-50b8-bd82-f721a9f86819', 3, 'A CPU register'),
('dd698d25-d997-5572-9015-da1acb1374f2', '9b9aca26-9ddc-50e7-b585-b7975644a007', 0, 'Apply controlled schema changes over time'),
('c6207383-78c4-5448-ae8f-7516db2f8b92', '9b9aca26-9ddc-50e7-b585-b7975644a007', 1, 'Encrypt rows'),
('0685461a-eeb9-5631-babc-cb8149f2a161', '9b9aca26-9ddc-50e7-b585-b7975644a007', 2, 'Style tables'),
('73ab6cef-6613-524e-9a57-600e1f6c9d65', '9b9aca26-9ddc-50e7-b585-b7975644a007', 3, 'Route packets'),
('adbbfdae-10ff-5c74-93d4-316dafa08578', '41f7d2d2-be06-5aa5-8185-5d3db72a8cde', 0, 'They hold locks and resources for extended periods'),
('c664f373-ee3c-5ef5-9042-b3d583b90949', '41f7d2d2-be06-5aa5-8185-5d3db72a8cde', 1, 'They reduce data size'),
('f4af1510-9c4b-557e-84b0-18e8ceb0155e', '41f7d2d2-be06-5aa5-8185-5d3db72a8cde', 2, 'They encrypt tables'),
('4d56df8c-3398-5aa4-b85c-a883d8805ccb', '41f7d2d2-be06-5aa5-8185-5d3db72a8cde', 3, 'They remove indexes'),
('7f185b8d-0958-5a4f-96b3-22885deb673f', '533486dd-b19f-56e1-9c33-c8d56e852253', 0, 'Metadata about the document'),
('4d16b2a6-54d0-5d6b-9d87-9f073c79291e', '533486dd-b19f-56e1-9c33-c8d56e852253', 1, 'Visible paragraph text'),
('d0e42055-e3fb-577b-8ba7-38b4e47a123d', '533486dd-b19f-56e1-9c33-c8d56e852253', 2, 'Database rows'),
('9bc50214-2629-5150-a4c5-f338c21f04e0', '533486dd-b19f-56e1-9c33-c8d56e852253', 3, 'CPU instructions'),
('033a6dc4-d23d-57eb-adb4-23149616f752', '5fe48895-e784-5f6c-bc78-00e61fe6a0a6', 0, 'A specific input by id'),
('a07b9aa4-d358-518f-99b7-f2b694772ad9', '5fe48895-e784-5f6c-bc78-00e61fe6a0a6', 1, 'A CSS file'),
('38ada702-1e9f-52c7-a678-26481bec2bcf', '5fe48895-e784-5f6c-bc78-00e61fe6a0a6', 2, 'A database table'),
('21ac72d7-af59-5a3c-a8d4-7349b7f69dce', '5fe48895-e784-5f6c-bc78-00e61fe6a0a6', 3, 'A network route'),
('f3f0f131-6289-5c56-9696-bc5d8878a6bb', 'c28f850e-fc50-5200-8b30-52950d15ac0b', 0, 'CSS provides better separation of presentation from structure'),
('b17b0a88-4173-5578-8b94-12b81fe835cb', 'c28f850e-fc50-5200-8b30-52950d15ac0b', 1, 'They improve SEO'),
('d9183c4c-d610-5bd9-a432-d03c367c4a62', 'c28f850e-fc50-5200-8b30-52950d15ac0b', 2, 'They encrypt content'),
('b2a54b56-143d-5fdb-8339-1ac03c6588eb', 'c28f850e-fc50-5200-8b30-52950d15ac0b', 3, 'They speed up CPUs'),
('65771aa2-e241-5443-94a8-71dcc61253a1', 'ea2d730b-1405-594e-b567-5542a85f4703', 0, 'Tricks users into revealing sensitive information'),
('83808953-e369-5820-8679-98426cfa5be3', 'ea2d730b-1405-594e-b567-5542a85f4703', 1, 'Encrypts traffic'),
('798561d6-8054-57d6-b666-630bb28e1b31', 'ea2d730b-1405-594e-b567-5542a85f4703', 2, 'Speeds up DNS'),
('58ac7924-2596-5b6d-a9dd-2703095fbea6', 'ea2d730b-1405-594e-b567-5542a85f4703', 3, 'Compresses images'),
('35fcf6c4-b783-591a-8a1d-04ef336d4aab', 'affbb86a-8474-5fdd-b433-9f9997a38cd5', 0, 'HttpOnly and Secure'),
('ff302d75-9589-53fa-b46b-399c13d6ab2f', 'affbb86a-8474-5fdd-b433-9f9997a38cd5', 1, 'Public and readable'),
('a06c9d3a-f4fc-5693-af3e-685439077347', 'affbb86a-8474-5fdd-b433-9f9997a38cd5', 2, 'Stored in HTML'),
('0a51fe55-cd20-5027-a237-1f2a9235b3ac', 'affbb86a-8474-5fdd-b433-9f9997a38cd5', 3, 'Compressed'),
('5e88c12a-774d-55b5-a965-509d044f2939', 'e1487252-09ed-50a5-b947-826999f07816', 0, 'Limiting permissions reduces damage from compromise'),
('be768a36-9584-5545-93a8-bf43cad43d27', 'e1487252-09ed-50a5-b947-826999f07816', 1, 'It speeds up CSS'),
('cae6247c-bb34-511e-9144-4cbcd2ff44c6', 'e1487252-09ed-50a5-b947-826999f07816', 2, 'It encrypts images'),
('8d0071ff-75eb-5d63-ade8-06185d9fccd8', 'e1487252-09ed-50a5-b947-826999f07816', 3, 'It removes HTTP'),
('dc0af5a5-e676-58e6-87e8-503addf9fdbe', '079afc09-d887-5d1e-a202-f2991c7e7a12', 0, 'Text size'),
('cf621ee1-bc93-5424-b55a-5bc4b216b41f', '079afc09-d887-5d1e-a202-f2991c7e7a12', 1, 'Database size'),
('4a629672-ee24-5853-99c7-e42be56bd743', '079afc09-d887-5d1e-a202-f2991c7e7a12', 2, 'Network size'),
('07edf151-a63b-5168-82c5-097816d3583f', '079afc09-d887-5d1e-a202-f2991c7e7a12', 3, 'CPU size'),
('ba0c9e5f-da24-5efc-a2e2-d3109965f3f2', 'db6726c2-8262-5444-a475-579be1d6984c', 0, 'Layout positioning before modern layout modules'),
('2b8378bc-fd55-5655-8cfa-ef4f824e9497', 'db6726c2-8262-5444-a475-579be1d6984c', 1, 'Encrypting text'),
('64f2d32f-7000-58a1-bd0e-56fdfc2d34ea', 'db6726c2-8262-5444-a475-579be1d6984c', 2, 'Indexing databases'),
('1846c417-6c32-5f6c-9f69-a59602877512', 'db6726c2-8262-5444-a475-579be1d6984c', 3, 'Routing packets'),
('6cbe494e-7e91-5680-8bd3-370ed14d89f6', 'eea88bbb-0607-55dc-aadd-4cb7c40272ef', 0, 'Flexbox and Grid provide native layout capabilities'),
('3f189784-7013-534b-9247-e312c63505c7', 'eea88bbb-0607-55dc-aadd-4cb7c40272ef', 1, 'They remove CSS'),
('7ba58bb3-9924-551d-90b5-b722c9745da1', 'eea88bbb-0607-55dc-aadd-4cb7c40272ef', 2, 'They encrypt styles'),
('ec532db0-937e-59b4-908f-6baf0c181d1e', 'eea88bbb-0607-55dc-aadd-4cb7c40272ef', 3, 'They disable selectors'),
('908bb61b-50af-5e93-8e01-1d60ccb1486d', '13663d90-5b77-5e09-ac7f-cae9af3b016f', 0, 'Limits on metrics such as page weight or load time'),
('3f9bd512-dd15-57d9-972e-af5806b7516d', '13663d90-5b77-5e09-ac7f-cae9af3b016f', 1, 'Database rows'),
('81466aae-8c66-553a-b6af-de0d8ffd0a27', '13663d90-5b77-5e09-ac7f-cae9af3b016f', 2, 'CPU registers'),
('97d02db7-5bd9-55c5-af87-6b7369f0a446', '13663d90-5b77-5e09-ac7f-cae9af3b016f', 3, 'Network cables'),
('1c2332ac-7a09-5901-a2e3-9a3a65608f3a', 'f657b6ed-9f40-5bb7-b58f-232e495ae4b6', 0, 'Unused code from bundles'),
('bbd93920-2ebf-5d38-91d2-e03cf7aee630', 'f657b6ed-9f40-5bb7-b58f-232e495ae4b6', 1, 'All CSS'),
('83b0c0aa-beff-55dc-a719-bdf8eb8078f7', 'f657b6ed-9f40-5bb7-b58f-232e495ae4b6', 2, 'Database indexes'),
('b2f70d0b-ab01-53f6-bb68-03880cc7953a', 'f657b6ed-9f40-5bb7-b58f-232e495ae4b6', 3, 'Network routes'),
('d620fdc7-1919-545d-951a-d905530270a3', 'c2539696-aec8-57b5-a7df-8cc1d45059cc', 0, 'They add network requests and execution cost outside your control'),
('01b4e129-2150-5f00-af6c-d2f43957e46c', 'c2539696-aec8-57b5-a7df-8cc1d45059cc', 1, 'They encrypt data'),
('e6418633-8bd2-53a2-9e39-c03cdd67ff8a', 'c2539696-aec8-57b5-a7df-8cc1d45059cc', 2, 'They remove CSS'),
('7efd0168-146d-5377-8a1f-ad65a239b84c', 'c2539696-aec8-57b5-a7df-8cc1d45059cc', 3, 'They disable DNS'),
('dcccd1ad-769a-51d4-8cd1-a6a1a6441f2d', 'c5e2c8cc-e145-5e85-a8ce-2e99e6124a8e', 0, 'The root font size'),
('a03cb25e-0bcd-5c1e-add8-36980966b8d6', 'c5e2c8cc-e145-5e85-a8ce-2e99e6124a8e', 1, 'The viewport width'),
('b204ae5d-3e66-532a-a09a-0134b6e34eca', 'c5e2c8cc-e145-5e85-a8ce-2e99e6124a8e', 2, 'The database size'),
('011bc629-1175-59da-9876-2b63239ebaca', 'c5e2c8cc-e145-5e85-a8ce-2e99e6124a8e', 3, 'The CPU clock'),
('cf9fedd1-6442-5e70-a15e-5e662ac6fe8a', 'fdf072ac-71c6-5076-b180-5cae2aef28e3', 0, 'The element''s font size context'),
('f3e74378-f48b-5a76-9811-1930fcf69527', 'fdf072ac-71c6-5076-b180-5cae2aef28e3', 1, 'The viewport width'),
('7c2ba0ed-1bac-52e1-aed5-46cecaa9aa7e', 'fdf072ac-71c6-5076-b180-5cae2aef28e3', 2, 'The database row'),
('1de9e2c3-883a-54d9-87f9-ca1c095e8c62', 'fdf072ac-71c6-5076-b180-5cae2aef28e3', 3, 'The network packet'),
('67ef437b-7e4d-5196-976f-ccbbb07b3d22', 'a8fc184a-2150-5cd1-91c1-39c69f344563', 0, 'Layout and interaction needs differ across devices and usage contexts'),
('5642751e-a7bc-56da-bb34-f8296a5006db', 'a8fc184a-2150-5cd1-91c1-39c69f344563', 1, 'Orientation never changes'),
('76f922fb-45d2-596e-9e6c-6369095ec2a4', 'a8fc184a-2150-5cd1-91c1-39c69f344563', 2, 'Input methods are identical'),
('0a662244-6952-5ffb-8f24-d66433d2b688', 'a8fc184a-2150-5cd1-91c1-39c69f344563', 3, 'CSS cannot adapt'),
('04b36b25-2ae9-5a82-b0f4-17d981650e31', '7f96a6a9-9f0f-5121-8fe5-00e2549a4988', 0, 'Inspect values during debugging'),
('0f1b3276-b9c6-5aea-bc43-8608689b5360', '7f96a6a9-9f0f-5121-8fe5-00e2549a4988', 1, 'Encrypt data'),
('0be062ff-c3d4-5e4c-b21d-113703c85fc1', '7f96a6a9-9f0f-5121-8fe5-00e2549a4988', 2, 'Compile code'),
('ac0017b8-b948-52f6-b73d-4a3b18888ab6', '7f96a6a9-9f0f-5121-8fe5-00e2549a4988', 3, 'Route packets'),
('8b5fb897-4d14-5f79-a914-edb6cbd962ee', 'c5956c31-a9c5-5de6-805b-3aed150f94b9', 0, 'Basic critical functionality works'),
('fd91c2b1-df45-5e24-a811-7db1bbdff75f', 'c5956c31-a9c5-5de6-805b-3aed150f94b9', 1, 'Every edge case'),
('52a88349-28e5-597c-a3e7-435a19f98730', 'c5956c31-a9c5-5de6-805b-3aed150f94b9', 2, 'Database schema'),
('dce8723d-eea9-57a4-affa-07c3b3334aa1', 'c5956c31-a9c5-5de6-805b-3aed150f94b9', 3, 'Network topology'),
('015f676b-913e-5f98-8d52-5cc858b01113', '0eb38cd8-696c-5897-bec5-a1d6b6d3e447', 0, 'External services introduce nondeterminism and slow tests'),
('2b0810c5-1dad-508c-b84c-2f3922da72d6', '0eb38cd8-696c-5897-bec5-a1d6b6d3e447', 1, 'External services encrypt tests'),
('9b9ae8f6-7f35-55e3-99bd-7b895e2ff98b', '0eb38cd8-696c-5897-bec5-a1d6b6d3e447', 2, 'External services remove assertions'),
('f3b71f08-33d5-5f5f-83fa-b12a2338d23a', '0eb38cd8-696c-5897-bec5-a1d6b6d3e447', 3, 'External services disable CI'),
('7ebbed51-d0ce-50b8-a7a3-f91ec597936c', '0b604b75-f436-5490-a06b-193e3752b54f', 0, 'A function passed to another function to be invoked later'),
('ff59f84f-ab0e-574b-915f-2a6eec9f073f', '0b604b75-f436-5490-a06b-193e3752b54f', 1, 'A CSS class'),
('596eb9b1-65b1-529b-b331-4d118dceba44', '0b604b75-f436-5490-a06b-193e3752b54f', 2, 'A database row'),
('cfd2c482-757e-5541-9778-59eaba2a8e30', '0b604b75-f436-5490-a06b-193e3752b54f', 3, 'A network packet'),
('421dbc2f-1148-50e5-ad0d-a0de752e8005', '9aace394-a3fb-5ef0-b194-eb1fb1a76403', 0, 'A new array with elements that pass a test'),
('bc92762f-a9ba-559f-a5b2-f1693d334473', '9aace394-a3fb-5ef0-b194-eb1fb1a76403', 1, 'The original array mutated'),
('d7a70f2c-57c2-5fe9-a9d5-8583d3067ece', '9aace394-a3fb-5ef0-b194-eb1fb1a76403', 2, 'A database row'),
('8b08daca-e78b-5f19-88d0-b035b60f0d31', '9aace394-a3fb-5ef0-b194-eb1fb1a76403', 3, 'A CSS class'),
('0be6ac83-d1dd-5574-afe8-097eee64abdf', '504b9c9b-0a8c-5d2c-9d1b-c48becdef659', 0, 'They depend only on inputs and produce predictable outputs'),
('cfe843b3-742a-5286-97e2-e726042ec67a', '504b9c9b-0a8c-5d2c-9d1b-c48becdef659', 1, 'They encrypt data'),
('278ba6d4-2d98-5177-a287-70ff5e1d848b', '504b9c9b-0a8c-5d2c-9d1b-c48becdef659', 2, 'They use global state'),
('79f629de-4b5b-528d-a5bf-1d1636f2127d', '504b9c9b-0a8c-5d2c-9d1b-c48becdef659', 3, 'They remove the DOM'),
('8ab2049e-c645-56fd-940c-137d59f2e18a', 'f22aede2-9bca-5c88-a7bd-2457378befa0', 0, 'A domain name to an IP address or service'),
('e5c37151-b67c-56a2-aecd-8c069a67c7ae', 'f22aede2-9bca-5c88-a7bd-2457378befa0', 1, 'A CSS class to an element'),
('dd9325e2-7679-578f-a249-c4e6448397d1', 'f22aede2-9bca-5c88-a7bd-2457378befa0', 2, 'A database row to a column'),
('0e420096-b938-5336-8fe0-69ca9c210f21', 'f22aede2-9bca-5c88-a7bd-2457378befa0', 3, 'A CPU to a thread'),
('b4a9f732-4533-5bdc-906d-14fe75ebe696', '3eeceac1-ae15-5ff5-8aee-a41dab1c0e55', 0, 'Managing infrastructure through versioned configuration files'),
('29143eaa-4333-51a7-880b-8a83714212fe', '3eeceac1-ae15-5ff5-8aee-a41dab1c0e55', 1, 'Encrypting CSS'),
('f6d623f9-8d31-58e3-8359-852fc8fbc4af', '3eeceac1-ae15-5ff5-8aee-a41dab1c0e55', 2, 'Styling pages'),
('92bfa2d5-5ba9-53c0-a53c-01c7743a4dbb', '3eeceac1-ae15-5ff5-8aee-a41dab1c0e55', 3, 'Routing packets'),
('7419b9b7-8d2c-5f0b-9ec5-be1689c75585', '0052c1c5-26d9-50ae-b752-07b5464543ba', 0, 'It detects runtime issues and performance regressions'),
('6b55242e-559e-5fb5-85f2-ae3afa29fa0b', '0052c1c5-26d9-50ae-b752-07b5464543ba', 1, 'It encrypts CSS'),
('73ae921d-9afb-5f5e-a24c-6a27b2aa3713', '0052c1c5-26d9-50ae-b752-07b5464543ba', 2, 'It removes tests'),
('10b65d51-f903-5d90-8c2c-b4bb6b366644', '0052c1c5-26d9-50ae-b752-07b5464543ba', 3, 'It disables HTTPS'),
('c54c63be-d9db-582e-b79f-0f66a30404db', 'd9a50b56-8ae4-5eaf-876e-2fdbc2229731', 0, 'Key-value pairs with any key type'),
('182e9388-0de2-5bd0-ae0d-73502ac05e0d', 'd9a50b56-8ae4-5eaf-876e-2fdbc2229731', 1, 'Only CSS classes'),
('01ba3543-b8e4-5f15-ac13-c19a2bfdf336', 'd9a50b56-8ae4-5eaf-876e-2fdbc2229731', 2, 'Only database rows'),
('ed7ab688-196b-5bdd-a522-8d8a7a54fdb4', 'd9a50b56-8ae4-5eaf-876e-2fdbc2229731', 3, 'Only network packets'),
('a0897b70-2762-5113-8a95-ea4b1b26aea6', 'c32bd814-dbb6-5a9e-9573-e6928e9d7204', 0, 'Errors when accessing properties of null or undefined'),
('41bf2f7c-5170-5d7c-abc1-6c4d42f334c2', 'c32bd814-dbb6-5a9e-9573-e6928e9d7204', 1, 'CSS errors'),
('cf4cbc64-70ee-5f39-bf6c-672b8d349142', 'c32bd814-dbb6-5a9e-9573-e6928e9d7204', 2, 'Database failures'),
('fed3511c-e818-587a-b552-6eea554fb651', 'c32bd814-dbb6-5a9e-9573-e6928e9d7204', 3, 'Network outages'),
('6205e946-3ffc-5902-9991-854a9bf5929d', '1fe8b0b5-b8a3-58a2-85aa-cd6d80407ca8', 0, 'The UI cannot respond to input until the thread is free'),
('c8fcbb70-2acc-5d4e-aed8-3a139a657226', '1fe8b0b5-b8a3-58a2-85aa-cd6d80407ca8', 1, 'It encrypts data'),
('42741f06-cd41-546e-9d02-325b298c30e9', '1fe8b0b5-b8a3-58a2-85aa-cd6d80407ca8', 2, 'It removes CSS'),
('7abbb073-472f-596b-87c0-8d5d745b25c9', '1fe8b0b5-b8a3-58a2-85aa-cd6d80407ca8', 3, 'It disables DNS'),
('963cde46-d946-5172-817d-ef9860380252', '8037bb23-68c7-595b-86bb-ddf7292e3084', 0, 'Remove a resource'),
('c1ec2a59-fae3-5ef3-9069-ecab42f79fd6', '8037bb23-68c7-595b-86bb-ddf7292e3084', 1, 'Retrieve a resource'),
('f8141cd5-95ab-5892-a75e-bca2e838b947', '8037bb23-68c7-595b-86bb-ddf7292e3084', 2, 'Create a resource'),
('ffebf781-8cc8-5382-b4e4-f5a3dc76dc2e', '8037bb23-68c7-595b-86bb-ddf7292e3084', 3, 'Encrypt a resource'),
('93c27047-32de-556a-9a80-80f924ae6d26', '1748ec77-0b63-5b73-b656-8f608d786021', 0, 'The structure and types of requests and responses'),
('b4e71905-621a-50b7-b893-9a2ad261a7a2', '1748ec77-0b63-5b73-b656-8f608d786021', 1, 'CSS colors'),
('3823c63b-ec35-5099-a80f-e16820886ffe', '1748ec77-0b63-5b73-b656-8f608d786021', 2, 'CPU registers'),
('423ce113-7075-5eaf-b4d5-c428c5265e0f', '1748ec77-0b63-5b73-b656-8f608d786021', 3, 'Network cables'),
('19716da3-a3d6-5be8-830a-1c927d5ae63d', 'b87cc17b-2e0e-5220-83fa-ff6d67ff1422', 0, 'Clients can handle errors predictably'),
('27ff92ac-f782-54a1-a7b9-3917c02cfc02', 'b87cc17b-2e0e-5220-83fa-ff6d67ff1422', 1, 'It encrypts responses'),
('f543c806-c495-5399-9eae-9928b56bcacd', 'b87cc17b-2e0e-5220-83fa-ff6d67ff1422', 2, 'It removes authentication'),
('4796df66-c131-5925-8fd1-618c87691074', 'b87cc17b-2e0e-5220-83fa-ff6d67ff1422', 3, 'It disables HTTP'),
('9f310c7e-a855-5acc-a93a-c4a81a25493d', 'effd7c22-814e-5b3c-9969-aca56ac494b2', 0, 'Modern syntax into browser-compatible code'),
('3bf066ce-f0c2-553b-aad7-29ab96063603', 'effd7c22-814e-5b3c-9969-aca56ac494b2', 1, 'Database rows'),
('3aae34c7-9a6a-5f82-b157-7f311e74ef81', 'effd7c22-814e-5b3c-9969-aca56ac494b2', 2, 'Network packets'),
('9ef1cd39-7cc6-5162-86f5-99362da5bda8', 'effd7c22-814e-5b3c-9969-aca56ac494b2', 3, 'CPU registers'),
('cff36cdf-7e4c-530c-a8d3-4cfdba5f81ce', 'c8afec57-fed5-55db-8b36-77e3e3fc85c2', 0, 'Share data across components without prop drilling'),
('66f31a68-db42-5d63-8859-2fca9457f387', 'c8afec57-fed5-55db-8b36-77e3e3fc85c2', 1, 'Encrypt components'),
('483e7008-9fd4-5e80-ae57-00db8009ceaf', 'c8afec57-fed5-55db-8b36-77e3e3fc85c2', 2, 'Style databases'),
('9cfd09e4-e2d2-5caf-ab0c-491f8146da31', 'c8afec57-fed5-55db-8b36-77e3e3fc85c2', 3, 'Route packets'),
('378e664f-9c7f-5da6-813d-45f42508e260', 'f127f4a8-4346-5558-9ab3-07e78178a4a2', 0, 'Stable keys help the framework correctly identify changed items'),
('c5555c91-5e61-5271-a736-5dcb62e654d0', 'f127f4a8-4346-5558-9ab3-07e78178a4a2', 1, 'Keys encrypt data'),
('a9bb1fb8-2710-5b63-b794-b5121c516a73', 'f127f4a8-4346-5558-9ab3-07e78178a4a2', 2, 'Keys remove CSS'),
('d6cd9cb8-9b0f-5d5e-a72b-8d102f132221', 'f127f4a8-4346-5558-9ab3-07e78178a4a2', 3, 'Keys disable JavaScript'),
('1c9058a1-e507-57ca-831a-d9ec30ee3e3d', '5b8f7f16-cd48-51ff-abd0-99d3a1bfea8c', 0, 'Defects and design issues early'),
('2c418522-9c36-5c59-bc0e-b58f61f1ba22', '5b8f7f16-cd48-51ff-abd0-99d3a1bfea8c', 1, 'Database failures'),
('6b5c22d9-5ac9-51a6-89ac-2f7f904cd92b', '5b8f7f16-cd48-51ff-abd0-99d3a1bfea8c', 2, 'Network outages'),
('fadf476c-2174-59bb-be48-56a8737c3740', '5b8f7f16-cd48-51ff-abd0-99d3a1bfea8c', 3, 'CPU faults'),
('8796cc86-2621-5807-b21e-03a690b2f291', '48069e59-611e-5874-b8c7-8d9b461f0de3', 0, 'Enable or disable features without redeploying'),
('c82a1061-a23c-5bfb-b7da-c15ce5ab2c5a', '48069e59-611e-5874-b8c7-8d9b461f0de3', 1, 'Encrypt CSS'),
('adbafbaa-32a1-5c38-af6c-1aea5e2cbe92', '48069e59-611e-5874-b8c7-8d9b461f0de3', 2, 'Remove tests'),
('f4ab7d95-6fb8-5174-97d6-bac75e5c0c27', '48069e59-611e-5874-b8c7-8d9b461f0de3', 3, 'Disable HTTPS'),
('55b1f6a5-83ec-510e-a2eb-36d0ec173eb2', 'eba7f090-54b4-580f-b5f9-106310a6ca18', 0, 'Logs, metrics and traces help diagnose complex distributed failures'),
('294ed77f-4844-519c-b185-c6411a591888', 'eba7f090-54b4-580f-b5f9-106310a6ca18', 1, 'It encrypts CSS'),
('dce12b68-574d-5fe2-9214-7d1ce8245552', 'eba7f090-54b4-580f-b5f9-106310a6ca18', 2, 'It removes databases'),
('63aef449-f7a0-5c2d-8709-a5f8b070e807', 'eba7f090-54b4-580f-b5f9-106310a6ca18', 3, 'It disables HTTP'),
('12a2e0da-7a37-57cf-881e-77ec57fe6998', 'e72a37fe-93d2-5ab6-be51-ce40739a6a6d', 0, 'Business logic coordinating data and operations'),
('93a44dc8-428b-54ba-9232-450dc746ba8c', 'e72a37fe-93d2-5ab6-be51-ce40739a6a6d', 1, 'CSS styles'),
('7ddd9213-3a5f-5a3b-8e63-21b9a054b827', 'e72a37fe-93d2-5ab6-be51-ce40739a6a6d', 2, 'HTML markup'),
('32a0508e-227c-5c91-837d-97b901778a4c', 'e72a37fe-93d2-5ab6-be51-ce40739a6a6d', 3, 'CPU registers'),
('7f65bda1-f20b-5206-ab9b-f4ce77158e75', '0f859901-c01b-52f8-bedd-27812baf5175', 0, 'Limit and offset or cursor parameters'),
('554a6d5a-17fb-55b2-862f-572cc4da52da', '0f859901-c01b-52f8-bedd-27812baf5175', 1, 'Only CSS'),
('f4ff4170-3739-53c2-85e8-0536b0c784ed', '0f859901-c01b-52f8-bedd-27812baf5175', 2, 'Only HTML'),
('28e436fb-0bdd-5e5d-9cc5-3a87496be2e3', '0f859901-c01b-52f8-bedd-27812baf5175', 3, 'Only DNS'),
('c654e54b-1a55-583f-8389-b121672a59c6', 'a6969f19-dea5-5b1a-b7af-adc8b8f81b32', 0, 'Limited connection pools can be depleted by slow or leaked connections'),
('1481f5f9-68fe-55ae-9bf9-0fd1da5cb689', 'a6969f19-dea5-5b1a-b7af-adc8b8f81b32', 1, 'Connections are unlimited'),
('992c11c5-2d59-565c-999f-a8f33f0e3c84', 'a6969f19-dea5-5b1a-b7af-adc8b8f81b32', 2, 'Databases encrypt connections'),
('369df0ea-e6ed-5b3d-ae9b-c7f04db27332', 'a6969f19-dea5-5b1a-b7af-adc8b8f81b32', 3, 'HTTP removes connections'),
('ac89bbef-3f5c-59bd-952e-017885be803d', '415e6742-9a05-5fda-ad30-f55b4614b890', 0, 'Apache HTTP Server'),
('5c68d6fe-a071-5ab5-b389-603b07178afe', '415e6742-9a05-5fda-ad30-f55b4614b890', 1, 'Mozilla Firefox'),
('27ff6a42-c8bb-515e-aba9-4da73292a360', '415e6742-9a05-5fda-ad30-f55b4614b890', 2, 'PostgreSQL'),
('4c91c2d0-804c-5615-b358-27e581d888bf', '415e6742-9a05-5fda-ad30-f55b4614b890', 3, 'Webpack'),
('20d2bd85-45c5-52ae-af80-747c68fa5387', '03709c79-b584-593c-9a95-6a29c15c95b8', 0, 'Node.js'),
('158ec4d4-9192-5ac9-978c-9f58c5ce4d3d', '03709c79-b584-593c-9a95-6a29c15c95b8', 1, 'Bootstrap'),
('de66991c-c13c-530b-b6e3-bf26fcfa74af', '03709c79-b584-593c-9a95-6a29c15c95b8', 2, 'jQuery'),
('26df60cb-e72d-5604-893e-9d7076a4d44c', '03709c79-b584-593c-9a95-6a29c15c95b8', 3, 'Sass'),
('779be782-b4a1-5543-8dd3-4c9eb8b7f903', 'cafd2dfd-d1a6-5655-9a25-cdc02396124c', 0, 'Successful responses'),
('d7203035-4512-50f5-9a04-7945ec5be698', 'cafd2dfd-d1a6-5655-9a25-cdc02396124c', 1, 'Redirections'),
('a7f8d9b1-0dce-5c01-b410-6ffbc1e6c7dd', 'cafd2dfd-d1a6-5655-9a25-cdc02396124c', 2, 'Server errors'),
('25cf6693-6a54-5ece-9aac-030328fe0aa4', 'cafd2dfd-d1a6-5655-9a25-cdc02396124c', 3, 'Client errors'),
('bbf4d8f4-f4c6-5829-b4f0-def1bd337c75', '6521a949-a498-5eda-b19c-91510b230f3e', 0, 'INSERT'),
('74865d03-483b-5f0f-8162-4049b8c7ea40', '6521a949-a498-5eda-b19c-91510b230f3e', 1, 'UPDATE'),
('9ff48642-18f9-52b6-b6e8-bd248fbefe9a', '6521a949-a498-5eda-b19c-91510b230f3e', 2, 'SELECT'),
('4f080890-9a77-59b8-90f6-e1496dcba0fe', '6521a949-a498-5eda-b19c-91510b230f3e', 3, 'DELETE'),
('782e1c3b-2638-5ab6-bdbe-6701d360a60c', '68702a11-b26b-5ec2-87d5-864f6098db21', 0, '<image>'),
('a4f7b5d0-2f76-5043-b315-05cb09fe4904', '68702a11-b26b-5ec2-87d5-864f6098db21', 1, '<img>'),
('956dc136-4af2-5dfb-93b0-76cffd1802d7', '68702a11-b26b-5ec2-87d5-864f6098db21', 2, '<src>'),
('48bd2b4f-2dd8-5f8b-ac54-67031bc85632', '68702a11-b26b-5ec2-87d5-864f6098db21', 3, '<a>'),
('69b429a7-c2bd-5dd4-b673-ea3130076133', '30541c67-f488-5bbd-9f14-20ebf8f4587c', 0, 'Requiring a second proof of identity in addition to the password'),
('f28f749b-5818-537c-bf63-048d40badf24', '30541c67-f488-5bbd-9f14-20ebf8f4587c', 1, 'Placing the password in the URL'),
('41a54ede-268a-53ad-9cac-05ffc26d2fa1', '30541c67-f488-5bbd-9f14-20ebf8f4587c', 2, 'Removing the need for passwords entirely'),
('f40cbc5e-f9e5-541a-a3f5-33c7105fa53e', '30541c67-f488-5bbd-9f14-20ebf8f4587c', 3, 'Speeding up login requests'),
('6d86254e-e0d6-5b26-8003-9b1092e72e0c', '548b9f09-86e6-5dd0-992b-a5fea2b07f80', 0, 'color'),
('f5873c8a-158c-5e3c-9006-0e0da40c36cf', '548b9f09-86e6-5dd0-992b-a5fea2b07f80', 1, 'border-color'),
('89b04563-2a38-52b3-89f0-142e4afcf992', '548b9f09-86e6-5dd0-992b-a5fea2b07f80', 2, 'text-background'),
('f381c48d-2403-53c8-8944-81ab1993cd1d', '548b9f09-86e6-5dd0-992b-a5fea2b07f80', 3, 'background-color'),
('f893a800-2916-5e26-bad3-91e1fef6b43a', 'ec0e8c29-dec4-5055-9741-6e2f199841bc', 0, 'px'),
('e33f37a8-ac41-55fc-9004-193395cb7895', 'ec0e8c29-dec4-5055-9741-6e2f199841bc', 1, 'pt'),
('3ec88d69-5468-51ff-97c7-219257accbec', 'ec0e8c29-dec4-5055-9741-6e2f199841bc', 2, 'vw'),
('b77b8cda-dc38-5d56-a9f5-cc1ba199b21f', 'ec0e8c29-dec4-5055-9741-6e2f199841bc', 3, 'cm'),
('d83e7760-beb9-5379-b00a-5df06521eabe', 'a054f1ff-ecfa-5685-a869-dcfd601b44e7', 0, 'let'),
('faf53cd0-7979-5519-b3b6-d81ee753ad32', 'a054f1ff-ecfa-5685-a869-dcfd601b44e7', 1, 'const'),
('90a5b4f5-b29d-510c-aca5-b2fd030ead47', 'a054f1ff-ecfa-5685-a869-dcfd601b44e7', 2, 'var'),
('1dfd65c7-5a60-5ad4-b817-ec34bd682c82', 'a054f1ff-ecfa-5685-a869-dcfd601b44e7', 3, 'static'),
('10449fb9-e451-50da-bf5c-ebb4674fb16f', '993aea57-e530-544b-a39f-acf1b181fa09', 0, 'The element whose id is ''x'''),
('8e70f088-bd11-59cd-b1fa-3740c275c3a9', '993aea57-e530-544b-a39f-acf1b181fa09', 1, 'All elements with class ''x'''),
('c0f61169-c9f4-5703-9839-3fb34340e229', '993aea57-e530-544b-a39f-acf1b181fa09', 2, 'A newly created element named ''x'''),
('b493d0bc-040a-5ec7-bc17-5d6b35ff7b90', '993aea57-e530-544b-a39f-acf1b181fa09', 3, 'A CSS rule for ''x'''),
('05efd03f-3ed4-527d-b630-6835e2a3fe50', '552aa0bf-2886-5cab-b587-39b7e677e6da', 0, 'Resolve domain names'),
('d9ce8711-31ba-5b30-8963-0cf4e12c0ff1', '552aa0bf-2886-5cab-b587-39b7e677e6da', 1, 'Style web pages'),
('5c191190-9321-5312-9244-35f7b215e135', '552aa0bf-2886-5cab-b587-39b7e677e6da', 2, 'Query a database'),
('07ecb8dc-f42e-5638-b66c-d33827cd56e1', '552aa0bf-2886-5cab-b587-39b7e677e6da', 3, 'Transfer files to and from a hosting server'),
('e095b597-a0d3-5f25-87f7-a18d0f024940', '8e219082-c2b1-5477-8553-a6c7b8e6f47c', 0, 'Content-Type'),
('146088bb-b8e1-5511-91d2-eed1909bb226', '8e219082-c2b1-5477-8553-a6c7b8e6f47c', 1, 'Accept-Language'),
('8f9ee8a2-ac6c-5fbe-be7e-a47a704ba15a', '8e219082-c2b1-5477-8553-a6c7b8e6f47c', 2, 'Authorization'),
('d6253b68-13e6-57d8-8b8d-0a84e9185629', '8e219082-c2b1-5477-8553-a6c7b8e6f47c', 3, 'Cache-Control'),
('e3388d63-1111-5ea7-b14b-38536a1ccc51', 'b55bda42-8b2f-5bbe-93d2-8e13cf4aee87', 0, 'A relational database'),
('6afec14a-9739-5f03-981e-1fc6ea672206', 'b55bda42-8b2f-5bbe-93d2-8e13cf4aee87', 1, 'A CSS framework with prebuilt responsive components'),
('91e05d29-6091-5cb8-a249-041d4598627c', 'b55bda42-8b2f-5bbe-93d2-8e13cf4aee87', 2, 'A server-side language'),
('6e327b42-c5ec-536b-9b34-24bb8237fee1', 'b55bda42-8b2f-5bbe-93d2-8e13cf4aee87', 3, 'A version control system'),
('9e2757ba-2a85-55b3-bdbe-effdd4a34110', 'ef836503-e2ee-5f3d-89ba-e652d76d7136', 0, 'Work on changes in isolation from the main line of code'),
('4c54ddb2-a99a-5757-abc1-48b9ae48fcd0', 'ef836503-e2ee-5f3d-89ba-e652d76d7136', 1, 'Encrypt the repository'),
('09d9db0d-1b9c-5151-be52-46177ab20307', 'ef836503-e2ee-5f3d-89ba-e652d76d7136', 2, 'Compress the project folder'),
('5161bb9d-6da1-5feb-9050-96a3c342b813', 'ef836503-e2ee-5f3d-89ba-e652d76d7136', 3, 'Deploy directly to browsers'),
('0ebbd7ea-046c-551d-bf05-23335db2d9a3', '00e1fb45-a1e1-5228-aace-c29f36d9f08b', 0, 'POST'),
('04ab9261-870f-5bae-a5d1-c1c3161e23cc', '00e1fb45-a1e1-5228-aace-c29f36d9f08b', 1, 'PATCH'),
('6fe799c6-6ec8-58b7-8397-ea5c49db674b', '00e1fb45-a1e1-5228-aace-c29f36d9f08b', 2, 'CONNECT'),
('7700a30a-c9f4-57ec-ae46-d77d350c980d', '00e1fb45-a1e1-5228-aace-c29f36d9f08b', 3, 'PUT'),
('ac5292d9-9559-5b49-890f-0ba0a10294b9', '14d58dd0-4589-58d6-a122-d8e0849cf2df', 0, 'HAVING'),
('c5c48e6d-9fe2-5830-9513-2a7afc2d4240', '14d58dd0-4589-58d6-a122-d8e0849cf2df', 1, 'ORDER BY'),
('d4873ced-5106-5294-b207-6b997a888e20', '14d58dd0-4589-58d6-a122-d8e0849cf2df', 2, 'WHERE'),
('613afb20-dfa8-5567-ac43-c7ebd639bd79', '14d58dd0-4589-58d6-a122-d8e0849cf2df', 3, 'LIMIT'),
('02f2a452-8151-5c11-ac16-8d5bd14afc01', 'a91a000d-b63a-5a2d-82a2-3885a11bcfe9', 0, 'Blocks HTML parsing until the script runs'),
('e7792e91-a467-512d-9513-20d2ce4b351e', 'a91a000d-b63a-5a2d-82a2-3885a11bcfe9', 1, 'Downloads the script in parallel and runs it after HTML parsing finishes'),
('a7271cb6-def8-50fd-bbfc-f264708b3217', 'a91a000d-b63a-5a2d-82a2-3885a11bcfe9', 2, 'Prevents the script from ever executing'),
('8d17c20b-0a00-57be-971b-eceb90b19b6e', 'a91a000d-b63a-5a2d-82a2-3885a11bcfe9', 3, 'Encrypts the script before download'),
('e6db81bf-5a79-5d78-ad8b-e3e156936669', '8cc72b50-6ca6-5e1d-ac6b-4ccae1085b73', 0, 'Content, padding and border'),
('2a3b4e76-fc96-57d7-8109-463c6e51972b', '8cc72b50-6ca6-5e1d-ac6b-4ccae1085b73', 1, 'Content only'),
('afae7d4f-4aef-5d31-ae37-d999807deac1', '8cc72b50-6ca6-5e1d-ac6b-4ccae1085b73', 2, 'Margin and padding only'),
('32872c55-4299-59f5-925d-ad391724af25', '8cc72b50-6ca6-5e1d-ac6b-4ccae1085b73', 3, 'Border and margin only'),
('b2a2c98c-f9b2-52a2-ae03-6464d79bca36', 'c0b33702-bd82-57e7-acdd-70108c0ab629', 0, 'It encrypts all cross-site traffic'),
('802b691d-a17d-536b-a59a-73c22f83da63', 'c0b33702-bd82-57e7-acdd-70108c0ab629', 1, 'It prevents pages from loading images from other sites'),
('be1a7666-9dc3-5737-b4ad-0a72c7b94d21', 'c0b33702-bd82-57e7-acdd-70108c0ab629', 2, 'It guarantees that servers reject malicious requests'),
('7e597dac-debd-5d57-8465-001c8dbd9ea5', 'c0b33702-bd82-57e7-acdd-70108c0ab629', 3, 'It stops scripts from one origin from reading data from another origin, limiting cross-site data theft')
ON CONFLICT (id) DO UPDATE SET
  option_text = EXCLUDED.option_text;

INSERT INTO question_options (id, question_id, option_order, option_text)
VALUES
('698573df-0ac0-5426-bf29-883789858d77', '674cbe08-e543-5b12-a002-d71eefc87526', 0, 'setTimeout(fn, 0) runs synchronously'),
('9172d07e-9fe7-5ae7-987a-6c45ed82bea9', '674cbe08-e543-5b12-a002-d71eefc87526', 1, 'Promises run on a separate operating-system thread'),
('05a4b301-834c-5e54-b779-6d8dc987bcc9', '674cbe08-e543-5b12-a002-d71eefc87526', 2, 'The event loop drains the microtask queue after the current task, before the next macrotask'),
('1709ae63-798a-53cb-be37-59b6b1fa3852', '674cbe08-e543-5b12-a002-d71eefc87526', 3, 'Timers always wait exactly one second'),
('aac52b8d-2326-5449-abc7-66843a6b01ba', 'f69c7f58-92e9-5927-8309-0e1368e12afd', 0, 'Systematically evaluating evidence and reasoning before forming a judgment'),
('97af3368-be82-5f92-93ed-31063090a3b3', 'f69c7f58-92e9-5927-8309-0e1368e12afd', 1, 'Accepting claims from authority figures without question'),
('1ae4e8ee-9e6c-5d96-96b5-9bd7988a8a63', 'f69c7f58-92e9-5927-8309-0e1368e12afd', 2, 'Relying on intuition for every decision'),
('d532c6f2-4a77-5ebd-9626-9013f95fa372', 'f69c7f58-92e9-5927-8309-0e1368e12afd', 3, 'Memorizing facts for quick recall'),
('c8ddee34-9020-5992-b54b-001038b05d04', '44922dee-9378-55b9-a9b4-d3ba9b5f47e5', 0, 'Distrusting all new information by default'),
('bd9c4183-d4eb-5dff-a7e0-2d55d4d9b9c3', '44922dee-9378-55b9-a9b4-d3ba9b5f47e5', 1, 'Seeking and interpreting information that supports existing beliefs'),
('982e0443-273f-5852-a9cb-2d3952cf6b97', '44922dee-9378-55b9-a9b4-d3ba9b5f47e5', 2, 'Changing beliefs readily on weak evidence'),
('61ac0ac5-a9d8-5a8b-9723-14474929ae56', '44922dee-9378-55b9-a9b4-d3ba9b5f47e5', 3, 'Preferring the first option presented in a list'),
('74d59983-1c5c-593a-8ce8-f19f9216f5f3', '0b6c7a3b-4188-5f6d-a9be-4a65ea9fa00c', 0, 'Hindsight bias'),
('c89d37ae-6d04-53ac-96c1-969f77fcd4c6', '0b6c7a3b-4188-5f6d-a9be-4a65ea9fa00c', 1, 'Survivorship bias'),
('0a627e67-3f34-5cc9-abf8-7678093783fd', '0b6c7a3b-4188-5f6d-a9be-4a65ea9fa00c', 2, 'Anchoring bias'),
('cc2f67af-e235-5ce6-bfda-0c8fd114d94e', '0b6c7a3b-4188-5f6d-a9be-4a65ea9fa00c', 3, 'Sunk cost fallacy'),
('83f3e867-0637-504b-9ca9-19104eae61e5', '43b9614a-aee4-56dd-ade5-fc4ac71e151b', 0, 'Representativeness heuristic'),
('f4728aab-77b2-5607-8b29-eb65a0c4ea7e', '43b9614a-aee4-56dd-ade5-fc4ac71e151b', 1, 'Anchoring heuristic'),
('3ae38ffe-7587-5100-ba3e-4218c234ced4', '43b9614a-aee4-56dd-ade5-fc4ac71e151b', 2, 'Affect heuristic'),
('b7a44dbc-d019-5237-8c46-f3e3bbda11b1', '43b9614a-aee4-56dd-ade5-fc4ac71e151b', 3, 'Availability heuristic'),
('58c2e681-f68d-552c-abca-707cae4be243', '4fd700aa-35bc-5f73-abf9-cf3e8ef58de3', 0, 'Hindsight bias'),
('56612466-85e2-52b6-b52c-60788351b9ee', '4fd700aa-35bc-5f73-abf9-cf3e8ef58de3', 1, 'Confirmation bias'),
('24d6605c-d725-5903-8fe9-2143708d0544', '4fd700aa-35bc-5f73-abf9-cf3e8ef58de3', 2, 'Self-serving bias'),
('9d3679b1-125a-527f-ab61-9f5126c36dc8', '4fd700aa-35bc-5f73-abf9-cf3e8ef58de3', 3, 'Fundamental attribution error'),
('312a61eb-5805-5548-8846-649bfe1d697f', 'cdea8bd3-56e2-5c3b-9d5f-db174717d69f', 0, 'Anchoring'),
('b1f52c9e-2a40-551c-82a1-b3ef38d96ae3', 'cdea8bd3-56e2-5c3b-9d5f-db174717d69f', 1, 'Sunk cost fallacy'),
('ef180942-ba73-51fa-9f3e-a1ac88438a18', 'cdea8bd3-56e2-5c3b-9d5f-db174717d69f', 2, 'Gambler''s fallacy'),
('b00545d5-fe69-5642-a059-a653e27a691d', 'cdea8bd3-56e2-5c3b-9d5f-db174717d69f', 3, 'Bandwagon'),
('6cd56f4c-5d09-5c5b-92d2-cb1936409cc6', '7526c7ec-8a72-503a-b463-17e96f473163', 0, 'Appeal to authority'),
('c159e15f-8831-5bf0-838a-ddbfa50cca13', '7526c7ec-8a72-503a-b463-17e96f473163', 1, 'Straw man'),
('b9cc6319-3546-5299-bf35-82240706ef35', '7526c7ec-8a72-503a-b463-17e96f473163', 2, 'Ad hominem'),
('da4a4015-83be-595c-b9b0-3709f010efd3', '7526c7ec-8a72-503a-b463-17e96f473163', 3, 'Red herring'),
('cb3827ad-cba1-5820-a846-bb4aa293aab9', '8a9247e6-8f16-50c1-8ce0-cfa04538d5b7', 0, 'Slippery slope'),
('a99c6cba-a6a1-544f-b7ab-3ae1c38caacb', '8a9247e6-8f16-50c1-8ce0-cfa04538d5b7', 1, 'False dilemma'),
('97a32b4c-6502-5149-8afa-b863dbe961b6', '8a9247e6-8f16-50c1-8ce0-cfa04538d5b7', 2, 'Circular reasoning'),
('918749b5-a363-55b3-b82e-13247d46f09c', '8a9247e6-8f16-50c1-8ce0-cfa04538d5b7', 3, 'Straw man'),
('2606a074-2e7b-58ef-98b6-72483707c676', '0474a03b-aa12-5c5a-8504-c8708edd09d3', 0, 'False dilemma'),
('7e106a2d-2ea3-5f8f-8b4b-b90d803efa52', '0474a03b-aa12-5c5a-8504-c8708edd09d3', 1, 'Ad hominem'),
('e077ffc2-3cc6-5af7-a827-9d9296a23b98', '0474a03b-aa12-5c5a-8504-c8708edd09d3', 2, 'Hasty generalization'),
('6ca3c632-b614-5c5c-9219-c3dc0268f864', '0474a03b-aa12-5c5a-8504-c8708edd09d3', 3, 'Tu quoque'),
('961a041a-22dd-5618-ba05-5c99d10aa3ed', '0c81e3e8-b165-5d00-8cd9-c5c5435ddb61', 0, 'Red herring'),
('09022349-172e-5229-adbb-db06386184ed', '0c81e3e8-b165-5d00-8cd9-c5c5435ddb61', 1, 'Slippery slope'),
('7990c1c7-5682-5325-8f73-6bbbfd1d4d4a', '0c81e3e8-b165-5d00-8cd9-c5c5435ddb61', 2, 'Post hoc'),
('2bf5d3ce-1e42-5e30-bbcb-931559d58e87', '0c81e3e8-b165-5d00-8cd9-c5c5435ddb61', 3, 'Appeal to emotion'),
('da64f216-c0e5-5fe0-a5ed-93b1e5a23017', '3bff7a86-969c-537d-9b00-3a42f2b2e3d0', 0, 'Bandwagon'),
('4c8dfb0d-fae1-585b-8320-f1e55da1e2b2', '3bff7a86-969c-537d-9b00-3a42f2b2e3d0', 1, 'Ad hominem'),
('8261031d-3a13-5948-957d-4d393acf8eda', '3bff7a86-969c-537d-9b00-3a42f2b2e3d0', 2, 'Appeal to authority (inappropriate)'),
('349730e3-f059-5ad2-8e10-7569f3134595', '3bff7a86-969c-537d-9b00-3a42f2b2e3d0', 3, 'Circular reasoning'),
('127e43e1-a257-5a72-bec6-bdccfac233ae', '2578bba0-3e96-5d96-9408-0eba98414a7a', 0, 'Appeal to authority'),
('0032b30f-8348-58cc-9165-2d0febce78fb', '2578bba0-3e96-5d96-9408-0eba98414a7a', 1, 'Straw man'),
('24d1fe70-fd09-567f-857b-795b4f7f4026', '2578bba0-3e96-5d96-9408-0eba98414a7a', 2, 'Red herring'),
('ae770600-8089-54d4-8a45-055140daf7b8', '2578bba0-3e96-5d96-9408-0eba98414a7a', 3, 'Bandwagon'),
('773c400e-375c-543f-a95b-1212bef4cd14', '8c22c981-06b4-57b8-8466-83a3ba7b383d', 0, 'Circular reasoning'),
('a4fc9143-3a75-50a2-9a05-820239d3e1d7', '8c22c981-06b4-57b8-8466-83a3ba7b383d', 1, 'Hasty generalization'),
('49425b50-ffda-5764-9a28-0f13d54b3b75', '8c22c981-06b4-57b8-8466-83a3ba7b383d', 2, 'False dilemma'),
('4636a9f3-bb1d-5cae-bfb2-cb5a6b3a680a', '8c22c981-06b4-57b8-8466-83a3ba7b383d', 3, 'Slippery slope'),
('2699ae20-6ad0-597d-804d-1a1400bf59e8', '15443fa6-785c-536a-8479-4e68a12ab61b', 0, 'Ad hominem'),
('bd0c9855-e5e1-5b03-9132-8d3d41eb821a', '15443fa6-785c-536a-8479-4e68a12ab61b', 1, 'Red herring'),
('53f5d1cf-dc8a-5e02-86c6-4728d93a62dd', '15443fa6-785c-536a-8479-4e68a12ab61b', 2, 'Straw man'),
('63337a8f-522a-5ded-af01-4cf5bf468184', '15443fa6-785c-536a-8479-4e68a12ab61b', 3, 'Tu quoque'),
('fc7ef228-b950-5794-b3f4-f6553378ee0c', '171940e7-f45a-5720-ba00-a84605bb2dc6', 0, 'Confirmation bias'),
('2a9ac367-aa8c-53ef-abc5-5b566aa6851c', '171940e7-f45a-5720-ba00-a84605bb2dc6', 1, 'Gambler''s fallacy'),
('b68e3a84-12e8-58e0-92a2-b9ae49e11cab', '171940e7-f45a-5720-ba00-a84605bb2dc6', 2, 'Post hoc ergo propter hoc'),
('7bb50e38-cdef-58fc-9c53-24640e97ec2b', '171940e7-f45a-5720-ba00-a84605bb2dc6', 3, 'Survivorship bias'),
('6837dd3b-8a7c-5bc7-ab50-5697a877f894', '068048ec-58ff-5ee8-9522-64b2fa01a849', 0, 'Red herring'),
('fd205190-c756-51a0-b950-712705b4158e', '068048ec-58ff-5ee8-9522-64b2fa01a849', 1, 'False dilemma'),
('35e30e17-a6dd-5225-af72-9aa26004e2ef', '068048ec-58ff-5ee8-9522-64b2fa01a849', 2, 'Ad hominem'),
('87d82269-c3f8-5c48-b633-db07bcf0bc84', '068048ec-58ff-5ee8-9522-64b2fa01a849', 3, 'Hasty generalization'),
('dc68142f-8106-5f96-84f1-9b8746bd5064', '25bd4233-9124-53fe-8ec6-595df4258dc9', 0, 'Appeal to emotion'),
('a9c37610-2845-52d4-91f9-58fb8423ca02', '25bd4233-9124-53fe-8ec6-595df4258dc9', 1, 'Appeal to authority'),
('b79690c1-8905-5362-83c6-55405667ecda', '25bd4233-9124-53fe-8ec6-595df4258dc9', 2, 'Circular reasoning'),
('237e50ee-3cc4-5a5e-b7fd-6e76a3b2dda1', '25bd4233-9124-53fe-8ec6-595df4258dc9', 3, 'Slippery slope'),
('c432e9bc-d884-529a-86ab-4be9b319de53', '1ec7c02f-1881-502a-a017-24164d89704b', 0, 'Ad hominem (general)'),
('8efa0ba3-c221-5818-9ccc-dc1f7c0f267d', '1ec7c02f-1881-502a-a017-24164d89704b', 1, 'Tu quoque'),
('85691041-d133-5ed5-9fe8-00cc9585cc49', '1ec7c02f-1881-502a-a017-24164d89704b', 2, 'Red herring'),
('bb3aa268-d24d-5d86-9051-62019dd29c64', '1ec7c02f-1881-502a-a017-24164d89704b', 3, 'Straw man'),
('2843c98b-4f1b-5da3-aa20-e960bbaf91b8', '6feb41c3-76c8-59f8-8da0-5924d6ec7970', 0, 'Base rate neglect'),
('25657010-2be9-56dc-ad84-041b100bd0a9', '6feb41c3-76c8-59f8-8da0-5924d6ec7970', 1, 'Hindsight bias'),
('3adc79ee-60e2-5073-ab48-7b40c891edba', '6feb41c3-76c8-59f8-8da0-5924d6ec7970', 2, 'Gambler''s fallacy'),
('101f2f7e-331c-547a-b7bc-32a89a079d63', '6feb41c3-76c8-59f8-8da0-5924d6ec7970', 3, 'Anchoring'),
('804ab45a-61b4-5947-9459-cd6438617f6d', '1ba713b7-b68d-51db-beb0-a25f377f437d', 0, 'Confirmation bias'),
('548d8d79-52f0-5ace-878d-b538885908ca', '1ba713b7-b68d-51db-beb0-a25f377f437d', 1, 'Anchoring'),
('5c476fd8-0f75-5330-ad23-20ac07fde532', '1ba713b7-b68d-51db-beb0-a25f377f437d', 2, 'Availability heuristic'),
('f9265f61-75ab-59a8-8eaa-495de81b7c03', '1ba713b7-b68d-51db-beb0-a25f377f437d', 3, 'Base rate neglect'),
('0ac13d04-fb99-5842-917e-95d374b55f76', '376e8f53-75a4-5da7-b0e0-7546c42763cf', 0, 'Dunning-Kruger effect'),
('76cd85c2-5a50-5ce5-8757-eb8909cae4d2', '376e8f53-75a4-5da7-b0e0-7546c42763cf', 1, 'Hindsight bias'),
('f04bcf1d-e70b-5ce3-8d87-e12331aa3cf4', '376e8f53-75a4-5da7-b0e0-7546c42763cf', 2, 'Sunk cost fallacy'),
('e9ff00d4-dd6d-5635-a023-0d1adda4baaa', '376e8f53-75a4-5da7-b0e0-7546c42763cf', 3, 'Framing effect'),
('265369cc-275a-5d01-ac23-acfbe1ea2516', '4823d938-3798-51ee-943a-c0c2ce7c4b7a', 0, 'Anchoring'),
('189a713d-fb71-56ea-a9d6-a5f66d58bf8a', '4823d938-3798-51ee-943a-c0c2ce7c4b7a', 1, 'Framing effect'),
('e152e898-4608-57ab-aeba-4b7ab6373285', '4823d938-3798-51ee-943a-c0c2ce7c4b7a', 2, 'Availability heuristic'),
('12f946f6-97b2-5f29-9732-e988a4dcdda8', '4823d938-3798-51ee-943a-c0c2ce7c4b7a', 3, 'Confirmation bias'),
('6059b523-921d-54a2-90ad-e65f5f7d0738', '013b21d6-ea26-5c50-a7d3-3acde10c0187', 0, 'Bandwagon'),
('1a19481d-62b8-5b27-800c-8de97ef5b1d7', '013b21d6-ea26-5c50-a7d3-3acde10c0187', 1, 'Sunk cost'),
('3c05e7be-1e52-5151-99af-fa89127bd2db', '013b21d6-ea26-5c50-a7d3-3acde10c0187', 2, 'Groupthink'),
('0571645c-0800-5305-8e33-ce2f0a35dbed', '013b21d6-ea26-5c50-a7d3-3acde10c0187', 3, 'Hindsight bias'),
('672d1a8c-f00c-50d0-8ffb-e6ae7007a8c1', '4d6b7717-e3b4-517a-870f-af9b85b9de3d', 0, 'Gambler''s fallacy'),
('ad7a63d6-d6bd-5f1d-8714-5b7967ec6f18', '4d6b7717-e3b4-517a-870f-af9b85b9de3d', 1, 'Hasty generalization'),
('2a915f75-de84-5162-801a-bcfdcd410a59', '4d6b7717-e3b4-517a-870f-af9b85b9de3d', 2, 'Slippery slope'),
('1ade9630-0a8f-564d-960c-1c9584d7fdd6', '4d6b7717-e3b4-517a-870f-af9b85b9de3d', 3, 'Occam''s razor'),
('e1c21a85-8f96-57f9-883d-88218a18cd54', '2b3f1916-f284-56e5-9c93-5aa650017dc5', 0, 'A confounding variable (hot weather) drives both'),
('98c44039-1801-57f2-896d-7a775474283e', '2b3f1916-f284-56e5-9c93-5aa650017dc5', 1, 'Ice cream consumption causes drowning'),
('857ab8cb-a0e0-5811-9243-7695bd8b50aa', '2b3f1916-f284-56e5-9c93-5aa650017dc5', 2, 'Drowning incidents cause ice cream sales'),
('fec283f8-6005-56cd-a918-399ffbe39e46', '2b3f1916-f284-56e5-9c93-5aa650017dc5', 3, 'The correlation is pure coincidence with no underlying relationship'),
('d6894145-5573-5a56-a496-ccf554494284', '59bb21eb-2ae2-59e2-a260-0f9414ac48f7', 0, 'Inductive reasoning'),
('f9269bf0-62f1-57c1-a022-f218255c1e0b', '59bb21eb-2ae2-59e2-a260-0f9414ac48f7', 1, 'Deductive reasoning'),
('72bc0de1-a04c-59a5-baed-6538759a001f', '59bb21eb-2ae2-59e2-a260-0f9414ac48f7', 2, 'Abductive reasoning'),
('e1fb5ecb-0ef8-57bc-a655-0200095cfde6', '59bb21eb-2ae2-59e2-a260-0f9414ac48f7', 3, 'Analogical reasoning'),
('baa74477-8dfe-5b24-92fc-d27f7e823a5d', '3c9bdfa4-79e0-502e-bfdb-4272d0b264a9', 0, 'Premise'),
('d46f5e11-edec-541d-9cc4-f829b1b4613c', '3c9bdfa4-79e0-502e-bfdb-4272d0b264a9', 1, 'Assumption'),
('56bec17f-a602-5c85-95dd-85d7487bb387', '3c9bdfa4-79e0-502e-bfdb-4272d0b264a9', 2, 'Conclusion'),
('ffdd000b-2b77-5a9f-9232-291db158d4a2', '3c9bdfa4-79e0-502e-bfdb-4272d0b264a9', 3, 'Counterexample'),
('3ebc2c5c-2e9b-5a22-9802-adef6ffa078b', '27683584-b957-55fb-a809-085cf80bb67e', 0, 'It is valid'),
('53d5594f-8d24-50ad-8850-bc02ada0cc81', '27683584-b957-55fb-a809-085cf80bb67e', 1, 'Its premises are true'),
('e9331f7d-ac0d-559a-b066-d45042ecb693', '27683584-b957-55fb-a809-085cf80bb67e', 2, 'It is persuasive to most listeners'),
('65da62ec-c30f-52eb-8122-93e31aa85099', '27683584-b957-55fb-a809-085cf80bb67e', 3, 'It is valid and all its premises are true'),
('c4d3f33e-7c7e-51a3-afb7-9a7b5f1fd3cd', '159b4223-d6ab-5db8-8b23-2cd5aea8b998', 0, 'Decision matrix'),
('2f3c4b34-46cb-5d13-be0b-2da49a12654e', '159b4223-d6ab-5db8-8b23-2cd5aea8b998', 1, 'Fishbone diagram'),
('d89c5a56-feb9-5bc0-9e66-672c9b5da910', '159b4223-d6ab-5db8-8b23-2cd5aea8b998', 2, 'Gantt chart'),
('283eb553-b023-5f28-9f94-185679293757', '159b4223-d6ab-5db8-8b23-2cd5aea8b998', 3, 'Pareto chart'),
('f2a93843-57ff-5851-b5c3-6d103fc54cfc', '9ec64d45-0476-5236-a9d5-8db8961ddb5b', 0, 'False dilemma'),
('344c45ea-f63c-583f-9fd6-47bb7d04464b', '9ec64d45-0476-5236-a9d5-8db8961ddb5b', 1, 'Loaded question'),
('b387953a-c8a9-5a81-94eb-0082b6b91247', '9ec64d45-0476-5236-a9d5-8db8961ddb5b', 2, 'Straw man'),
('a637e7b2-6dd6-58b2-99c4-4282eb6d9afd', '9ec64d45-0476-5236-a9d5-8db8961ddb5b', 3, 'Red herring'),
('2e0c63ab-b65f-5720-b871-2bf7b5323f48', '8b176964-46f5-5289-9f63-d3361dd9c617', 0, 'Sunk cost fallacy'),
('2ab610b3-e904-5c5f-b7b9-389ddfd5fa11', '8b176964-46f5-5289-9f63-d3361dd9c617', 1, 'Survivorship bias'),
('8aaedbcf-4d12-574c-ad56-d39086ee9387', '8b176964-46f5-5289-9f63-d3361dd9c617', 2, 'Post hoc fallacy'),
('29c1ed1d-208c-54d5-aeda-474c2fbfe420', '8b176964-46f5-5289-9f63-d3361dd9c617', 3, 'Anchoring bias'),
('16906783-e33c-5325-b210-d09b19c871c6', '7c99aba9-2e9a-5756-af1d-5eefaf8602a1', 0, 'A gain of 5 rupees'),
('c79dd285-eeb9-5216-bd17-cf3608bbf555', '7c99aba9-2e9a-5756-af1d-5eefaf8602a1', 1, 'A gain of 490 rupees'),
('9015b739-a5cf-530f-bfae-b975086f3f8d', '7c99aba9-2e9a-5756-af1d-5eefaf8602a1', 2, 'A loss of 5 rupees'),
('7eb7b4ef-a97c-5f32-b42e-91d6816f3a4d', '7c99aba9-2e9a-5756-af1d-5eefaf8602a1', 3, 'A loss of 10 rupees'),
('4da71dd6-d1ed-58d6-bb13-6e5fcf1f5857', '6f64bda0-1e5f-552e-8588-8d4d4c319d1c', 0, 'Anchoring'),
('8cc859dd-8994-5b1d-9b69-be723a78824d', '6f64bda0-1e5f-552e-8588-8d4d4c319d1c', 1, 'Survivorship bias'),
('b15749ef-690b-5c43-a41a-af2032a95e06', '6f64bda0-1e5f-552e-8588-8d4d4c319d1c', 2, 'Confirmation bias'),
('8abfe6de-88ab-50e2-9e5a-3ef869e87e11', '6f64bda0-1e5f-552e-8588-8d4d4c319d1c', 3, 'Framing effect'),
('5e8b4d41-d724-5556-a828-2cd88a9be9c6', '809f0a2e-797a-5353-9533-843dc24ed450', 0, 'Higher-achieving students tend to have more structured routines that include breakfast'),
('27d6a6ca-ca59-5983-aedb-80bb93036ab3', '809f0a2e-797a-5353-9533-843dc24ed450', 1, 'Breakfast directly causes higher grades in every case'),
('c267a596-95ea-55ca-9905-dbde1d496be4', '809f0a2e-797a-5353-9533-843dc24ed450', 2, 'The correlation is entirely due to measurement error'),
('30c38d88-2a21-506a-82f1-c7f3fb867d06', '809f0a2e-797a-5353-9533-843dc24ed450', 3, 'Higher grades cause students to eat breakfast the following year'),
('8157f3c7-afc8-5d24-9f49-33c5cabbb4da', '78b81743-26e6-5296-b361-9787ea26664f', 0, 'Tu quoque'),
('ae3cdb7d-e68b-513b-8f85-2cda45af4149', '78b81743-26e6-5296-b361-9787ea26664f', 1, 'Appeal to authority'),
('fa360dba-c313-5e2b-8b96-d8ad5dcba278', '78b81743-26e6-5296-b361-9787ea26664f', 2, 'Straw man'),
('4678eec4-b362-5724-b215-af9a5d459e3e', '78b81743-26e6-5296-b361-9787ea26664f', 3, 'False dilemma'),
('3cc0b93b-87e4-5012-b5e6-258a383da0fc', '4853b7ca-d9bb-5dbd-a202-4e176179becd', 0, 'It is double-barrelled'),
('9eb7fd62-8d98-5eee-8e8f-c25f97a7a116', '4853b7ca-d9bb-5dbd-a202-4e176179becd', 1, 'It uses circular reasoning'),
('234c40c2-d3e9-54c5-a187-f6871a27062d', '4853b7ca-d9bb-5dbd-a202-4e176179becd', 2, 'It is a false dilemma'),
('d711e29c-6d7e-5dad-8351-91c7ccccaf47', '4853b7ca-d9bb-5dbd-a202-4e176179becd', 3, 'It uses loaded language that biases responses'),
('2e5acba3-648b-5553-83b0-3e5d0c5b01b6', 'e2b39934-c130-5d89-b954-6c96717b67a8', 0, 'Observing that recovered patients often took the treatment'),
('d4e12b3c-fc42-5b3d-8dc7-5402e1fd841b', 'e2b39934-c130-5d89-b954-6c96717b67a8', 1, 'Asking patients to recall treatment use'),
('f4790ce4-54b4-51f1-ae61-418f4cbb2607', 'e2b39934-c130-5d89-b954-6c96717b67a8', 2, 'A randomised controlled trial comparing treatment with placebo'),
('d6a51a63-bf98-5bf3-831b-12a4a16bb04d', 'e2b39934-c130-5d89-b954-6c96717b67a8', 3, 'Comparing national recovery rates with treatment sales'),
('e258d15d-9da7-54ae-ba4f-be978c96b94a', 'd6f16012-4c65-5dc8-ab3c-a4ff3bbb740a', 0, 'Framing effect'),
('525fca88-b3e6-5ff6-ac6d-5e0365b00927', 'd6f16012-4c65-5dc8-ab3c-a4ff3bbb740a', 1, 'Availability heuristic'),
('f9795357-1df8-5413-b374-a94c9c155219', 'd6f16012-4c65-5dc8-ab3c-a4ff3bbb740a', 2, 'Base-rate neglect'),
('df85e7c6-12b0-5b16-8b63-bcac464adbe9', 'd6f16012-4c65-5dc8-ab3c-a4ff3bbb740a', 3, 'Gambler''s fallacy'),
('9d26d056-0929-5cee-a4ff-41d893600a24', 'c4232c94-d95a-5fa2-a2fa-eee43d025fd8', 0, 'Valid and sound'),
('7ff70978-4408-5a0d-a177-503cf07f0d7b', 'c4232c94-d95a-5fa2-a2fa-eee43d025fd8', 1, 'Hasty generalization'),
('6cb9ea09-90eb-569b-a3ea-c8795bdb2ed1', 'c4232c94-d95a-5fa2-a2fa-eee43d025fd8', 2, 'Circular reasoning'),
('89321185-f01b-5428-95cf-c6dbb0de9943', 'c4232c94-d95a-5fa2-a2fa-eee43d025fd8', 3, 'Appeal to authority'),
('9464740a-be5f-509b-bbe5-22b932af6d5e', '876b7fdd-5b3a-5640-b9e6-c268f1944f31', 0, 'The claim is circular and proves nothing'),
('832568dc-5dee-58db-951e-6ded22bdb060', '876b7fdd-5b3a-5640-b9e6-c268f1944f31', 1, 'The claim attacks the arguer''s character'),
('e647cc55-0111-5df9-ad3f-736579ef5df3', '876b7fdd-5b3a-5640-b9e6-c268f1944f31', 2, 'The claim has been empirically verified'),
('94cb24b1-f45c-5bef-898c-ed14e71be556', '876b7fdd-5b3a-5640-b9e6-c268f1944f31', 3, 'The chain of consequences is asserted without evidence for each link'),
('bd02ea6b-e508-5c5e-b587-ce6e92381d17', '12e0be37-c257-5184-bf39-0fb89d442b94', 0, 'Cutting marketing always fails, so the dilemma is real'),
('5c950949-0029-5f9f-8f17-7dcffa30e3f7', '12e0be37-c257-5184-bf39-0fb89d442b94', 1, 'There are other options, such as reallocating spend to higher-yield channels'),
('fcb8aedb-6d8a-58f1-963f-acaf69dbc758', '12e0be37-c257-5184-bf39-0fb89d442b94', 2, 'The speaker is not a marketing expert'),
('7b51c6cc-3a8a-5e62-a6b1-8f547a732537', '12e0be37-c257-5184-bf39-0fb89d442b94', 3, 'The statement is true by definition'),
('d4c0cd3c-061d-56d1-8352-6110668414a6', '5599834f-f934-55fb-a870-aff18664678c', 0, 'All apps using new frameworks succeed'),
('6f60ae87-7c4a-52d6-9805-8bcb2a090359', '5599834f-f934-55fb-a870-aff18664678c', 1, 'Users care primarily about the underlying framework'),
('9686d4f7-ebf9-57ee-825c-5e3f45470f05', '5599834f-f934-55fb-a870-aff18664678c', 2, 'The team knows the framework'),
('48e3b673-ef82-57bd-95e9-2f97824f5958', '5599834f-f934-55fb-a870-aff18664678c', 3, 'The framework is free'),
('1d343b9e-3d65-5621-8b47-7c88a8993c6a', '4f84e56f-4a1d-5861-9ab2-20a8609fd868', 0, 'Anchoring'),
('4aa15567-12a0-5b5e-b46b-9a802e7ef33a', '4f84e56f-4a1d-5861-9ab2-20a8609fd868', 1, 'Sunk cost'),
('14920e63-da77-5bb3-9d51-92df66b3f0f5', '4f84e56f-4a1d-5861-9ab2-20a8609fd868', 2, 'Regression to the mean'),
('67cad06f-ab8f-59ff-9db1-56415ecabe49', '4f84e56f-4a1d-5861-9ab2-20a8609fd868', 3, 'Survivorship bias'),
('3d0002e5-aaf4-5c9d-b1cd-ec9688955e5a', 'c2739425-9a2a-5045-bf27-ec0e6405f863', 0, 'Pointing out a documented history of perjury in this exact matter'),
('7e981fd1-1edb-5b04-b0d7-12a52864cfdf', 'c2739425-9a2a-5045-bf27-ec0e6405f863', 1, 'Pointing out the witness wears unusual clothes'),
('7e1c3037-a13e-528c-832e-781156aaa99d', 'c2739425-9a2a-5045-bf27-ec0e6405f863', 2, 'Pointing out the witness supports a different political party'),
('46d950af-6fd1-52d0-9041-25d62286b3af', 'c2739425-9a2a-5045-bf27-ec0e6405f863', 3, 'Pointing out the witness is younger than the judge'),
('501c9875-e378-5723-9dde-3654eb834f4b', '63d6d2db-07dd-5665-9ee9-0711e34faa11', 0, 'The redesign used a modern colour palette'),
('caa56db7-ba01-5f74-9378-346abe5ace2a', '63d6d2db-07dd-5665-9ee9-0711e34faa11', 1, 'The CEO approved the redesign'),
('7e116269-927e-51ed-aca5-7a4d059d3541', '63d6d2db-07dd-5665-9ee9-0711e34faa11', 2, 'The redesign took three months to build'),
('c76c8917-4660-5c94-8274-0cb0c5249a63', '63d6d2db-07dd-5665-9ee9-0711e34faa11', 3, 'A major competitor shut down during the same period, driving customers to us'),
('20133471-2595-53a7-95a0-88386b381449', 'b77c81d5-dba9-5de3-821e-bf430c2f06a3', 0, 'Illusion of unanimity'),
('c9d5caca-dd09-5b16-bfe1-d776421b4e93', 'b77c81d5-dba9-5de3-821e-bf430c2f06a3', 1, 'Sunk cost fallacy'),
('2fe6e1df-5485-54d2-9eae-d209606f001f', 'b77c81d5-dba9-5de3-821e-bf430c2f06a3', 2, 'Anchoring'),
('e28d1b40-54a0-521d-833b-145ff7c16d5a', 'b77c81d5-dba9-5de3-821e-bf430c2f06a3', 3, 'Availability heuristic'),
('96094507-2e42-5d36-94ff-2c048adad3a2', '3ecee91b-6a30-5e2d-8921-82c09cd4fb8f', 0, 'Option Y has higher expected value than X'),
('b36be0ef-b223-5b45-b3c1-db15c40ff3e3', '3ecee91b-6a30-5e2d-8921-82c09cd4fb8f', 1, 'Option X has higher expected value than Y'),
('f3d2bfdd-d761-56ba-8907-2da74934f258', '3ecee91b-6a30-5e2d-8921-82c09cd4fb8f', 2, 'X and Y have equal expected value'),
('b1839344-2c16-5fdf-b9af-d7bf6c3670fd', '3ecee91b-6a30-5e2d-8921-82c09cd4fb8f', 3, 'X''s expected value cannot be computed'),
('3e45e4c7-1f6c-5cfc-8bf3-8aaa0267f38f', 'd97e2c2e-c602-5b7c-a569-6aa0c371fb22', 0, 'About 99%'),
('8ce12f02-72a9-570f-a318-12f1d6b6cfb2', 'd97e2c2e-c602-5b7c-a569-6aa0c371fb22', 1, 'About 90%'),
('79b4406c-f358-57cb-b0ef-44b3cd3c87d9', 'd97e2c2e-c602-5b7c-a569-6aa0c371fb22', 2, 'About 9%'),
('aa698c71-d2ec-5ab8-9ed8-4cc32f2fbe91', 'd97e2c2e-c602-5b7c-a569-6aa0c371fb22', 3, 'About 50%'),
('2693eed7-4568-591f-8458-0dae0c70dc99', '16e6c007-e8cf-5dcb-b349-d37913692ca8', 0, 'Affirming the consequent'),
('ce23949d-43af-5cd4-8a2f-f8d127adb6cb', '16e6c007-e8cf-5dcb-b349-d37913692ca8', 1, 'Denying the antecedent'),
('98784fb3-142a-5007-b612-2f958ee746bc', '16e6c007-e8cf-5dcb-b349-d37913692ca8', 2, 'Begging the question'),
('14072fdf-62dc-5d9f-8db3-81ed418d954a', '16e6c007-e8cf-5dcb-b349-d37913692ca8', 3, 'Hasty generalization'),
('262cc410-dfed-5f01-81a9-73364e11728e', 'b82cdf28-55b5-532f-a6c6-c92a0c5c2319', 0, 'False dilemma'),
('fbeedbca-d777-5ea8-8182-c25c909d8657', 'b82cdf28-55b5-532f-a6c6-c92a0c5c2319', 1, 'Slippery slope'),
('e8c6127e-dbf0-5731-9386-46f5ca8c311b', 'b82cdf28-55b5-532f-a6c6-c92a0c5c2319', 2, 'Tu quoque'),
('9c25e6ca-8ebd-54d7-8115-3b4bca820660', 'b82cdf28-55b5-532f-a6c6-c92a0c5c2319', 3, 'Post hoc'),
('a4ba437e-48ce-5f13-ab22-2c6b14c6001f', 'e555d809-0995-5584-89a1-c80a3607e02c', 0, 'The certain 130 because it is riskless'),
('db6bc16c-69e3-51d9-926e-833559d02802', 'e555d809-0995-5584-89a1-c80a3607e02c', 1, 'The risky project, whose expected value is 140'),
('1a137fe9-5717-5442-b8c8-bd881c48e529', 'e555d809-0995-5584-89a1-c80a3607e02c', 2, 'The two options have equal expected value'),
('b3f91574-723c-54ac-be6f-9ab750efa8f8', 'e555d809-0995-5584-89a1-c80a3607e02c', 3, 'The risky project, whose expected value is 200'),
('ca33e4ba-6c3c-506e-935a-c17a365c3e83', '225c893c-1e3c-5fbd-b454-a5ee7a2fa93c', 0, 'Study B is stronger because its effect size is larger'),
('a6a48af2-801f-5c55-88bf-6e0e09db663e', '225c893c-1e3c-5fbd-b454-a5ee7a2fa93c', 1, 'Both studies are equally reliable'),
('a866a612-bf5f-58e7-be21-6a5ff762c383', '225c893c-1e3c-5fbd-b454-a5ee7a2fa93c', 2, 'Neither study supports any inference'),
('5759c720-8cab-5843-b032-e04207628f52', '225c893c-1e3c-5fbd-b454-a5ee7a2fa93c', 3, 'Study A provides stronger causal evidence despite its smaller effect size'),
('b9c28db3-40a3-594c-8052-b8bb30b4bc65', '4b6dc79e-576d-596c-98c2-62dd458c0beb', 0, 'Modus ponens'),
('9fff60fd-630c-5281-a246-23b35cd90c95', '4b6dc79e-576d-596c-98c2-62dd458c0beb', 1, 'Modus tollens'),
('8805260e-92e3-5951-80da-6017ed8b5504', '4b6dc79e-576d-596c-98c2-62dd458c0beb', 2, 'Affirming the consequent'),
('283c4237-9b0f-5680-9eb8-87e0fd6d42f3', '4b6dc79e-576d-596c-98c2-62dd458c0beb', 3, 'Disjunctive syllogism'),
('c4640f91-3533-5523-ae69-889622251c2f', '78683b74-1158-5fc7-858a-3dd8c848e771', 0, 'Increasing the sample size tenfold'),
('2622f905-8abe-5ad8-b57a-ffcaca080333', '78683b74-1158-5fc7-858a-3dd8c848e771', 1, 'Refining self-reported intake accuracy'),
('2184d73a-3533-5111-a2d0-60029ce00cfc', '78683b74-1158-5fc7-858a-3dd8c848e771', 2, 'Reporting statistical significance'),
('7863d00a-35cf-5a42-8b43-c3a388e4139a', '78683b74-1158-5fc7-858a-3dd8c848e771', 3, 'Adjusting for smoking, income, and exercise in a regression'),
('ef71926c-4751-5e6d-9f79-86c7ece55f4c', 'afb85222-b632-5fa4-ae77-81073a2e3b16', 0, 'Supplier A (6.4)'),
('a86dbeea-506c-5833-b751-5b65ad11d36a', 'afb85222-b632-5fa4-ae77-81073a2e3b16', 1, 'Supplier B (5.0)'),
('d1350af9-6e0e-56fa-9e9c-d4f1146be8d9', 'afb85222-b632-5fa4-ae77-81073a2e3b16', 2, 'Supplier C (5.4)'),
('c1b31d60-4dfa-591c-960e-f84a926eb2dc', 'afb85222-b632-5fa4-ae77-81073a2e3b16', 3, 'None; scores are too close to call'),
('1f462c49-a4e7-5ed8-88c3-d837ab49ae45', '61abf426-f451-5c04-82a7-4c6127b72d72', 0, 'Devise a plan'),
('ce663299-95de-5497-8cb7-5ec86cca8851', '61abf426-f451-5c04-82a7-4c6127b72d72', 1, 'Carry out the plan'),
('f0f56365-3743-5030-909c-3c64a2a514c5', '61abf426-f451-5c04-82a7-4c6127b72d72', 2, 'Look back'),
('d054a8bd-8f09-5ae6-bb3c-b7e1432422c0', '61abf426-f451-5c04-82a7-4c6127b72d72', 3, 'Understand the problem'),
('ebaeca12-b3a9-5cc2-b268-1cc6dca698fe', 'ff90751e-285d-5228-8ba3-7e650971dbc5', 0, 'The resources currently available'),
('fa0ec0ad-ed66-5cce-a6ab-765026a1b53f', 'ff90751e-285d-5228-8ba3-7e650971dbc5', 1, 'The target outcome the solver aims for'),
('75d9132f-b443-5bc9-9336-255b3d1f8484', 'ff90751e-285d-5228-8ba3-7e650971dbc5', 2, 'The team responsible for solving it'),
('66bfe41b-3b6f-52c3-93df-363d4f02eab0', 'ff90751e-285d-5228-8ba3-7e650971dbc5', 3, 'The tools used to build the solution'),
('39e7a0fc-d0f0-57e3-95c2-0fe31e0fe9c6', 'eeeb1d9c-c370-5add-986c-b0b54042cbee', 0, 'A preferred solution style'),
('2c8d369e-051d-523a-b43a-efeb56e4cfd8', 'eeeb1d9c-c370-5add-986c-b0b54042cbee', 1, 'The root cause of the problem'),
('52f277e9-1f59-5d3f-a739-a23e47eb19a5', 'eeeb1d9c-c370-5add-986c-b0b54042cbee', 2, 'An assumption the solver makes'),
('1afd8f45-45aa-5737-99fc-a90319083f90', 'eeeb1d9c-c370-5add-986c-b0b54042cbee', 3, 'A limitation on acceptable solutions'),
('474dce17-4d8d-5ada-a09c-c04445e8bd21', '750ebb1f-b22a-53ad-9c88-517b117c04c5', 0, 'The underlying cause of failure'),
('204bcc70-0cc0-5078-896e-f33617b4bb72', '750ebb1f-b22a-53ad-9c88-517b117c04c5', 1, 'A documented requirement'),
('3fcc0081-21d3-5b3c-ad58-7682ae0c32db', '750ebb1f-b22a-53ad-9c88-517b117c04c5', 2, 'A visible effect that signals a problem'),
('cc4a8fb8-60a9-56c1-8fce-55be974b200b', '750ebb1f-b22a-53ad-9c88-517b117c04c5', 3, 'A proposed solution'),
('a8661002-6f7e-52b9-8be6-e8e758dae5b7', 'd1e46e49-c2d9-5b39-b0a2-73893bc675ba', 0, 'The most visible symptom'),
('775b2978-63bf-575c-8988-32d38bb34156', 'd1e46e49-c2d9-5b39-b0a2-73893bc675ba', 1, 'The most recent change'),
('3f7fffcc-8d81-54b8-a7c8-0261b0e71595', 'd1e46e49-c2d9-5b39-b0a2-73893bc675ba', 2, 'The proposed fix'),
('dc3aa3d8-b70d-5147-a703-b479a89fe8d9', 'd1e46e49-c2d9-5b39-b0a2-73893bc675ba', 3, 'The fundamental reason the problem occurs'),
('dbea39d8-83ac-5745-b8c7-43c339bdb171', '73744da3-1bfd-5250-9d71-7dfa5f8dab1e', 0, 'The boundary of what is included and excluded'),
('c8824d16-87c3-583d-b53f-f6cbe5925659', '73744da3-1bfd-5250-9d71-7dfa5f8dab1e', 1, 'The number of people affected'),
('f94271d1-702c-54ce-97fb-7c9bb13f9039', '73744da3-1bfd-5250-9d71-7dfa5f8dab1e', 2, 'The time it takes to solve'),
('806a1cd4-e246-5fc5-b2cd-1fd2514143a7', '73744da3-1bfd-5250-9d71-7dfa5f8dab1e', 3, 'The cost of a solution'),
('d84f4736-f07b-585f-ace7-deacabd523fa', 'd7794ef2-8a4c-59df-9ddf-62f0102d9ecb', 0, 'Reducing scope to fit budget'),
('3ea4abf0-f71e-5785-9a26-875ea30b78c5', 'd7794ef2-8a4c-59df-9ddf-62f0102d9ecb', 1, 'Documenting scope formally'),
('0230075f-2b8a-57a6-91ba-24d898b14bbb', 'd7794ef2-8a4c-59df-9ddf-62f0102d9ecb', 2, 'Gradual expansion of scope beyond the original plan'),
('cbfefa6f-3358-5b28-b5b7-decac47b6c48', 'd7794ef2-8a4c-59df-9ddf-62f0102d9ecb', 3, 'Adjusting scope after user testing'),
('39bfac44-8663-539b-ba28-3b860b83d2d1', '1659908c-f0c6-54c7-ab7f-b82a9ea04194', 0, 'Any tool used in analysis'),
('c82dceca-921a-5a8e-a93c-6ef428131319', '1659908c-f0c6-54c7-ab7f-b82a9ea04194', 1, 'Only the developer who fixes it'),
('3ab6857a-7daa-5eaf-b313-c8592c68818c', '1659908c-f0c6-54c7-ab7f-b82a9ea04194', 2, 'Anyone affected by the problem or solution'),
('9306e805-3540-53ea-9328-5dcfaa484964', '1659908c-f0c6-54c7-ab7f-b82a9ea04194', 3, 'Only the person who reports the problem'),
('bfa1b5f6-ca17-51d0-a608-9b1ac45df08b', '27b1f041-2483-5e01-8b7f-6e83cf78d1b0', 0, 'An unusual input or boundary condition'),
('33ee5404-4f0a-5ab0-81b5-4565fb52721b', '27b1f041-2483-5e01-8b7f-6e83cf78d1b0', 1, 'The most typical scenario'),
('97994226-70da-55b7-a976-f4dcedc920ad', '27b1f041-2483-5e01-8b7f-6e83cf78d1b0', 2, 'An irrelevant detail'),
('2bc1bda4-c50a-5db9-a44c-7c49d4b08bb8', '27b1f041-2483-5e01-8b7f-6e83cf78d1b0', 3, 'A hypothetical solution'),
('cc4be622-0c7e-540a-9616-646fd6016068', '1a109a53-29cb-56d4-8065-8f493f7cee42', 0, 'It replaces the original problem'),
('71934481-41fd-581b-bf76-2cb62222f45e', '1a109a53-29cb-56d4-8065-8f493f7cee42', 1, 'It hides the problem from stakeholders'),
('6f76bffa-e415-5c9e-9295-5be00c02c8a0', '1a109a53-29cb-56d4-8065-8f493f7cee42', 2, 'It eliminates all constraints'),
('bc5b694a-1f03-5038-a98d-3b4675176747', '1a109a53-29cb-56d4-8065-8f493f7cee42', 3, 'It confirms understanding and surfaces ambiguity'),
('38b1c691-4635-512e-9117-649696e4f248', '00e3cc7c-114f-5ece-b8c9-e408803dedc6', 0, 'Estimate effort'),
('3742bfcb-61dc-54e4-b72c-61044af73a07', '00e3cc7c-114f-5ece-b8c9-e408803dedc6', 1, 'Identify root causes'),
('546849b3-ea34-5760-ad40-0c994f903724', '00e3cc7c-114f-5ece-b8c9-e408803dedc6', 2, 'Rank stakeholders'),
('bf65c8c9-c7f7-5779-997f-2e092f207440', '00e3cc7c-114f-5ece-b8c9-e408803dedc6', 3, 'Document assumptions'),
('ca64ba9c-bc33-51b2-a1d6-922a1cd81d8b', 'eaddea25-cd49-51cd-9ab2-d645e224f1dd', 0, 'Schedule tasks'),
('7985d9a0-c778-56f5-be13-681024676a45', 'eaddea25-cd49-51cd-9ab2-d645e224f1dd', 1, 'Allocate budget'),
('62210db3-ae81-5623-b658-b818cd1459ff', 'eaddea25-cd49-51cd-9ab2-d645e224f1dd', 2, 'Brainstorm categories of possible causes'),
('0d9d2439-05ed-5264-8b0d-68ecf342cc5b', 'eaddea25-cd49-51cd-9ab2-d645e224f1dd', 3, 'Choose a programming language'),
('ce420c2b-9fa5-553f-acc1-51ddecc0dd7e', 'f42a1db0-ec4e-52d8-83bc-db7a8cd55b8b', 0, 'What the system must do'),
('4b5937b4-1c1b-593b-a34a-989fd6a55bdd', 'f42a1db0-ec4e-52d8-83bc-db7a8cd55b8b', 1, 'How well the system performs'),
('99b534a9-67d1-5ef2-9779-1ac36a709672', 'f42a1db0-ec4e-52d8-83bc-db7a8cd55b8b', 2, 'Non-essential features'),
('dc5c0df3-f3e8-5308-9ad6-91ad511a9e08', 'f42a1db0-ec4e-52d8-83bc-db7a8cd55b8b', 3, 'Hardware specifications'),
('3a979bf4-14d0-5196-b63d-622811790e6e', '13afe04b-7c14-515d-97ad-55c8aa25fef9', 0, 'Specific features'),
('8f41ff00-2a06-5f72-ba24-d874d4f621f0', '13afe04b-7c14-515d-97ad-55c8aa25fef9', 1, 'Business goals only'),
('476f7165-cfc6-5d3d-af06-1c87277957b7', '13afe04b-7c14-515d-97ad-55c8aa25fef9', 2, 'Bugs fixed'),
('95fe06b1-adfc-5b0e-afbe-cfc0237e9b69', '13afe04b-7c14-515d-97ad-55c8aa25fef9', 3, 'Constraints such as performance or usability'),
('e8071b6a-63e4-5d8c-9e52-dc29c20e5b21', 'ca564a80-263b-5287-bb8b-05571aaef5a0', 0, 'A verified fact'),
('5e69d4b0-f715-514e-9425-8103615daf49', 'ca564a80-263b-5287-bb8b-05571aaef5a0', 1, 'A guaranteed constraint'),
('e912c42b-263f-574c-9cd6-67416c35bf08', 'ca564a80-263b-5287-bb8b-05571aaef5a0', 2, 'A statement accepted as true without proof'),
('e3d509c5-3e74-5384-b256-cc1330fa13a1', 'ca564a80-263b-5287-bb8b-05571aaef5a0', 3, 'A rejected hypothesis'),
('5bf9f18f-ba21-5c53-b1d6-75480df48ed1', '1544c5fc-3d3c-5718-b52d-a53cd8b207eb', 0, 'Estimate code size'),
('ec630955-689c-5f60-8592-3a7c360ae123', '1544c5fc-3d3c-5718-b52d-a53cd8b207eb', 1, 'Clarify what enters and leaves the system'),
('850719ea-b3d5-51d3-a011-9fe29e776e77', '1544c5fc-3d3c-5718-b52d-a53cd8b207eb', 2, 'Choose a database'),
('1d9e71e8-8fd9-5e8a-ae71-e1e9acbba60c', '1544c5fc-3d3c-5718-b52d-a53cd8b207eb', 3, 'Avoid stakeholder interviews'),
('2cc93e10-f168-5e60-8d64-a339fb33c6e8', '1d27e7d8-b252-5f89-a7c0-d7425a7ad3d5', 0, 'Differences between current and desired state'),
('9cfde90b-cc1b-5141-82a6-a0549d82beca', '1d27e7d8-b252-5f89-a7c0-d7425a7ad3d5', 1, 'Similarities between teams'),
('ca8a114a-628f-5e29-9f35-616336551550', '1d27e7d8-b252-5f89-a7c0-d7425a7ad3d5', 2, 'Costs of hardware'),
('c8b7c9a0-cf6c-58eb-9e3b-75c156eac9c3', '1d27e7d8-b252-5f89-a7c0-d7425a7ad3d5', 3, 'Length of project plans'),
('b5fa8040-ba58-590d-96ec-14b559f3986c', '01fa1979-aef6-5a23-85f7-6410fe9207f7', 0, 'It reduces requirement changes'),
('4c2b9630-21fc-5640-9b67-60a08db85906', '01fa1979-aef6-5a23-85f7-6410fe9207f7', 1, 'It eliminates edge cases'),
('e141461b-dc12-53b9-8a55-0cefcd0f6a15', '01fa1979-aef6-5a23-85f7-6410fe9207f7', 2, 'It speeds up delivery'),
('3b3d09d4-15f9-53bb-a052-b7aef8f41add', '01fa1979-aef6-5a23-85f7-6410fe9207f7', 3, 'It allows multiple interpretations and unclear success'),
('e3db32f3-01d2-5c5e-84b6-e214bac18742', '96a59563-36bb-5228-9df3-4d4d5742e3f3', 0, 'Hiding the problem'),
('7ca0cd48-4553-5f8c-a0f1-a9e1dbe14d8c', '96a59563-36bb-5228-9df3-4d4d5742e3f3', 1, 'Splitting it into smaller manageable subproblems'),
('d8e030a1-8a38-5a5e-874f-454b2b1cf963', '96a59563-36bb-5228-9df3-4d4d5742e3f3', 2, 'Removing the constraints'),
('9712c5d8-ab1d-5d4d-918f-53de782c3c20', '96a59563-36bb-5228-9df3-4d4d5742e3f3', 3, 'Answering it without data'),
('363e2a26-94bc-51dc-85c1-25db134f45e0', '0c5b13dc-d35b-5f50-8a43-95c3b2efff9b', 0, 'Detect what a good solution looks like'),
('20d5d2a1-1d83-54a9-b61d-839693d4fef4', '0c5b13dc-d35b-5f50-8a43-95c3b2efff9b', 1, 'Prevent any changes'),
('c36d7387-d45e-5137-a47d-7831fccbd2d8', '0c5b13dc-d35b-5f50-8a43-95c3b2efff9b', 2, 'Guarantee the solution'),
('77c12d34-6ca9-5bc4-96a3-332767c0802b', '0c5b13dc-d35b-5f50-8a43-95c3b2efff9b', 3, 'Eliminate ambiguity in stakeholders'),
('a8b3ac41-7850-5cee-aecf-baafb134f7a1', 'c8914792-e083-5ee4-a882-083f74fa0bd5', 0, 'Show expertise'),
('36745f1a-ad54-5575-9878-e970e522b676', 'c8914792-e083-5ee4-a882-083f74fa0bd5', 1, 'Reduce uncertainty about the problem'),
('e722889c-1af0-54b9-9c12-d71ed442d15d', 'c8914792-e083-5ee4-a882-083f74fa0bd5', 2, 'Add scope'),
('6e2c4518-cfe3-5d90-925d-7ab31a28a0ab', 'c8914792-e083-5ee4-a882-083f74fa0bd5', 3, 'Delay the project'),
('724a8784-6bfc-5ff3-93bc-439b9bd6914a', 'b910e525-f730-52df-83f2-42669e0df1b7', 0, 'What is inside versus outside the problem'),
('50a77e11-cb9e-5ecc-9df2-a36bee963b76', 'b910e525-f730-52df-83f2-42669e0df1b7', 1, 'The cost ceiling'),
('62aeae3b-5619-54ae-897e-b5ab320060cc', 'b910e525-f730-52df-83f2-42669e0df1b7', 2, 'The team size'),
('489d6e32-a1b1-5bb2-a4c5-8725d10e76f7', 'b910e525-f730-52df-83f2-42669e0df1b7', 3, 'The language choice'),
('90b07b99-2be3-5f6b-a395-26440603fec8', '6fd28b16-1e59-51f1-ac57-1779322f74ca', 0, 'To hide them from stakeholders'),
('e07ce871-b086-55ac-b326-c50a7e98b752', '6fd28b16-1e59-51f1-ac57-1779322f74ca', 1, 'To fill documentation space'),
('5e9efaaa-2203-589b-a179-24ceb20bf5bf', '6fd28b16-1e59-51f1-ac57-1779322f74ca', 2, 'So they can be challenged and verified later'),
('aa485ef0-9448-5cac-bfe7-13850808db29', '6fd28b16-1e59-51f1-ac57-1779322f74ca', 3, 'To satisfy auditors only'),
('375cce2d-4b04-5611-9a71-7f8a83a1454c', 'f75d0c12-52f3-566c-b806-51828d36e325', 0, 'Known unknowns are recognized gaps; unknown unknowns are not yet recognized'),
('7d071bde-b0d1-5783-a69f-780660a90498', 'f75d0c12-52f3-566c-b806-51828d36e325', 1, 'They are identical in practice'),
('3af090b5-af7b-5cc9-9f2d-3adbcad01cb8', 'f75d0c12-52f3-566c-b806-51828d36e325', 2, 'Unknown unknowns are documented constraints'),
('e8c5a621-6682-5d62-9287-452b89ba17ce', 'f75d0c12-52f3-566c-b806-51828d36e325', 3, 'Known unknowns are unverified facts'),
('85fd6194-7108-5db3-a924-18ce4f7d1945', '0a5523c6-8e2f-529a-9e9b-c7cc8353ee3a', 0, 'Fix code faster'),
('f764094c-4e17-51d3-87d7-a7521c30cc30', '0a5523c6-8e2f-529a-9e9b-c7cc8353ee3a', 1, 'Gather needs and expectations'),
('55b23bae-23de-5b02-b951-495e1ee23a95', '0a5523c6-8e2f-529a-9e9b-c7cc8353ee3a', 2, 'Save storage'),
('5e14f7fd-b478-5db7-96d7-a260f639ad32', '0a5523c6-8e2f-529a-9e9b-c7cc8353ee3a', 3, 'Increase network speed'),
('a134a5f4-63b3-5d28-aa3a-b0a8c41f727b', 'bd840b59-1bd4-5c82-a24f-f8daf88acc23', 0, 'Requiring two problems at once'),
('3d9830b9-bd49-5779-b6f1-ac1d3ebb698d', 'bd840b59-1bd4-5c82-a24f-f8daf88acc23', 1, 'Confusing two teams'),
('c134d75c-3a72-573b-a868-0bc37234863c', 'bd840b59-1bd4-5c82-a24f-f8daf88acc23', 2, 'Using the wrong programming language'),
('4d2c768a-c83c-59be-83a5-694a2a4cbc39', 'bd840b59-1bd4-5c82-a24f-f8daf88acc23', 3, 'Stating the problem in terms of a proposed fix'),
('0e948eda-802e-594d-8a84-96c1ee745c10', '3067ce78-45b0-59c0-8af0-a0a55c2daaf9', 0, 'Encoding data'),
('72ebebc2-ff99-5a0f-8a10-826284c60a11', '3067ce78-45b0-59c0-8af0-a0a55c2daaf9', 1, 'Testing the solution'),
('b094b1d1-b1bf-5c64-8766-a516669cc0b6', '3067ce78-45b0-59c0-8af0-a0a55c2daaf9', 2, 'Choosing how to describe the problem and its context'),
('2e5e40bd-51c4-563a-b466-2dbc3bc9c03d', '3067ce78-45b0-59c0-8af0-a0a55c2daaf9', 3, 'Estimating cost'),
('a10832d3-641b-58f4-8aa3-2bd888283033', '64e377d1-cd7d-59e1-9b75-9dd5d82ba106', 0, 'The specific result that counts as success'),
('cf0e4894-b8ad-596e-8f93-c8013eb5be0a', '64e377d1-cd7d-59e1-9b75-9dd5d82ba106', 1, 'Any possible result'),
('8def752f-8ff7-5dc0-9c41-51c1ab044710', '64e377d1-cd7d-59e1-9b75-9dd5d82ba106', 2, 'The worst-case result'),
('ade8bac6-431e-583e-9bca-a0cc4c4fe9d9', '64e377d1-cd7d-59e1-9b75-9dd5d82ba106', 3, 'A recommended tool'),
('c8acf1ae-a72b-5feb-ba2a-1d182715afc0', 'c61db4bd-84ae-5bca-b024-c9d27cd4102c', 0, 'Ensure all code compiles'),
('71b67d04-925a-5d3f-b538-bc8c55383c7e', 'c61db4bd-84ae-5bca-b024-c9d27cd4102c', 1, 'Verify the statement is specific, measurable and scoped'),
('91eae71a-2928-5746-9c64-b176b58f1684', 'c61db4bd-84ae-5bca-b024-c9d27cd4102c', 2, 'Rank the team'),
('c8aa18d9-16bc-5dd7-a055-dfbec10a6499', 'c61db4bd-84ae-5bca-b024-c9d27cd4102c', 3, 'Approve the budget'),
('662f5f51-eb3f-5c75-81ba-64f9d0589f46', '60ac861f-3e1d-5a7b-b467-a21adeaf8e50', 0, 'A recommended programming language'),
('a6007dfe-4624-51b5-859e-ea39a8eba2ce', '60ac861f-3e1d-5a7b-b467-a21adeaf8e50', 1, 'An optional nice-to-have'),
('92aecf1c-8802-5f94-87da-0dababe7454e', '60ac861f-3e1d-5a7b-b467-a21adeaf8e50', 2, 'A condition or capability needed by a stakeholder'),
('cfee5bda-e4da-5760-bebc-0a6d62c494e7', '60ac861f-3e1d-5a7b-b467-a21adeaf8e50', 3, 'A personal preference without justification'),
('a6e55617-4e54-5ce2-ac65-ed048328587f', 'd6210f7a-bf97-5042-9f70-1f52f1d76f44', 0, 'Sales dropped last quarter'),
('d16cb7f7-36a7-54d1-a7d7-c46e6873aa1f', 'd6210f7a-bf97-5042-9f70-1f52f1d76f44', 1, 'We should redesign the website'),
('b078c8c3-760c-586e-9054-292831b0cac4', 'd6210f7a-bf97-5042-9f70-1f52f1d76f44', 2, 'Sales dropped 15% last quarter due to unresolved payment failures'),
('55d1b440-7861-5e5c-806d-b944fe65ce15', 'd6210f7a-bf97-5042-9f70-1f52f1d76f44', 3, 'Customers are unhappy with us'),
('4e9f270c-ca97-516a-984f-fd6bd8e4120a', 'f4df957b-6464-5252-b4a7-1f5405b29607', 0, 'Why is this problem important'),
('182a38e8-a2a5-5f6e-b5ea-8dfe5013977a', 'f4df957b-6464-5252-b4a7-1f5405b29607', 1, 'Which user groups and regions are in scope for the first release'),
('6e0aae21-1169-56c4-9585-50d510a5d686', 'f4df957b-6464-5252-b4a7-1f5405b29607', 2, 'How long will the solution take'),
('0460bbba-35f0-5b46-a3ec-29af9565c64a', 'f4df957b-6464-5252-b4a7-1f5405b29607', 3, 'How much budget is available'),
('55192f4b-aec9-50b8-9c8f-f9ee15d90616', 'eff0af10-536c-5de1-80e7-278def3a2ee9', 0, 'Root cause'),
('0d45552c-56c1-5fcb-9e5e-2a3fcadd0e20', 'eff0af10-536c-5de1-80e7-278def3a2ee9', 1, 'Framing'),
('bbdc5d37-aeca-5041-8bfe-82fd1f9cf33e', 'eff0af10-536c-5de1-80e7-278def3a2ee9', 2, 'Confirmation bias'),
('49fb4b05-5bd3-54d9-894e-77adc81ca27e', 'eff0af10-536c-5de1-80e7-278def3a2ee9', 3, 'Scope creep'),
('c4dd2c7f-e02d-54ff-b9a0-aa848fff9e8e', 'af46fd43-9711-5a82-a1e5-f97bb6418176', 0, 'The checkout page has a 60% abandonment rate and needs investigation'),
('61a432f7-9821-59f3-a9b2-a1047ee6bd01', 'af46fd43-9711-5a82-a1e5-f97bb6418176', 1, 'Customers are lazy'),
('7b2f48d3-5bdd-5b53-a73b-d6ffe34fac62', 'af46fd43-9711-5a82-a1e5-f97bb6418176', 2, 'We need a new website'),
('e38e3b2a-2b47-59b4-8b3b-c2e6931d62f0', 'af46fd43-9711-5a82-a1e5-f97bb6418176', 3, 'Abandonment is normal'),
('f04a2e83-56c2-5c5d-aee2-796f7333fde4', 'b5e806e9-c98a-5500-b0ad-dfe3ce70c0dc', 0, 'Server crash'),
('34d48c26-2744-54ae-9e6d-69577736a3d7', 'b5e806e9-c98a-5500-b0ad-dfe3ce70c0dc', 1, 'Out of memory'),
('96c69ca6-73d2-57d0-a6a3-bf45c59cecf4', 'b5e806e9-c98a-5500-b0ad-dfe3ce70c0dc', 2, 'Missing log rotation'),
('48820112-ff82-5c46-a191-1a7446aa40e4', 'b5e806e9-c98a-5500-b0ad-dfe3ce70c0dc', 3, 'High traffic'),
('00281185-dd54-5a4a-b89f-663495d44015', 'b6424666-3e89-5f66-97da-5fd39a521336', 0, 'Functional requirement'),
('b9375ea4-92f9-508d-a8d7-52e9d6db9cc7', 'b6424666-3e89-5f66-97da-5fd39a521336', 1, 'Non-functional requirement'),
('dd8c3255-2b8b-58bc-a546-87c691028e22', 'b6424666-3e89-5f66-97da-5fd39a521336', 2, 'Design document'),
('1dd488ad-cd12-560e-ba39-64bcd059156b', 'b6424666-3e89-5f66-97da-5fd39a521336', 3, 'Bug report'),
('1e75ef39-f93e-5c17-bdfa-8fe2c505bdc6', 'a4df14ee-304d-5d41-92d4-e2b44d26dfe0', 0, 'A verified fact'),
('ff37fd82-271b-5b7c-8bcf-8be276727988', 'a4df14ee-304d-5d41-92d4-e2b44d26dfe0', 1, 'A constraint that cannot change'),
('ca639981-3678-5a84-94d0-b677b721ea46', 'a4df14ee-304d-5d41-92d4-e2b44d26dfe0', 2, 'A non-functional requirement'),
('d0ff0349-1fdb-52f0-b5f0-feba88a22874', 'a4df14ee-304d-5d41-92d4-e2b44d26dfe0', 3, 'An assumption that should be documented and checked'),
('3ee50b0e-a2ab-5fd7-989f-10416d988e60', '1ebbe248-706b-5b48-a794-9881d39e1125', 0, 'The initial solution does not need to support international customers'),
('f9d8b273-4ac2-53dc-aa9b-9dfea26ab383', '1ebbe248-706b-5b48-a794-9881d39e1125', 1, 'Only international customers are affected'),
('88c0f4b6-8f7e-5a08-bc57-9df348594d1e', '1ebbe248-706b-5b48-a794-9881d39e1125', 2, 'The solution is invalid'),
('baeeabe7-91ef-52a8-80a5-43dcf680b375', '1ebbe248-706b-5b48-a794-9881d39e1125', 3, 'All customers are excluded'),
('379eeb37-da4c-5f0c-9891-7af45aaed917', 'e3226b32-a3c2-5216-b391-60bc8b914114', 0, 'Reduce budget'),
('f6fc1f06-91bc-5aa4-adbb-50a9c9e81774', 'e3226b32-a3c2-5216-b391-60bc8b914114', 1, 'Ignore the problem'),
('c2e8a5ed-27bc-50e4-84e2-128335c8466d', 'e3226b32-a3c2-5216-b391-60bc8b914114', 2, 'Add more features'),
('8d5fb018-cfe0-5fd4-8dc9-5a4ce8f86630', 'e3226b32-a3c2-5216-b391-60bc8b914114', 3, 'Profile network, parsing, rendering and database stages separately'),
('5e2a78d3-857f-5795-a329-29a765e0913c', '4190ad0c-5a5e-5eb7-9a01-46699d776f79', 0, 'It is clear and ready to solve'),
('8c36fb38-33d4-5df1-96f5-1afc183cb55b', '4190ad0c-5a5e-5eb7-9a01-46699d776f79', 1, 'The word ''better'' is already measurable'),
('ec9689f3-5c1b-5efe-b040-066a7371abc0', '4190ad0c-5a5e-5eb7-9a01-46699d776f79', 2, 'It lacks a measurable success criterion'),
('526c72ad-0c9c-50cc-adea-3b333e75c6e3', '4190ad0c-5a5e-5eb7-9a01-46699d776f79', 3, 'It can be solved without clarification'),
('3c8a0188-4a0f-5e90-aa3f-184e5814b6d4', '1876e993-b469-5b13-a8f4-85e1b530fb32', 0, 'Preferred language'),
('5024aa95-736c-5d61-a5bf-6ff080bbaf05', '1876e993-b469-5b13-a8f4-85e1b530fb32', 1, 'Team size'),
('828c8109-7bba-5fac-8c60-428651325651', '1876e993-b469-5b13-a8f4-85e1b530fb32', 2, 'Budget'),
('2ec21013-f716-5525-9c0f-14998e50168a', '1876e993-b469-5b13-a8f4-85e1b530fb32', 3, 'Specific threat model and success criteria'),
('ab737536-4573-59a7-b613-7c52990bf423', '3339ed5b-e48d-5d43-9c46-eed646f815cb', 0, 'The app''s median page load exceeds 4 seconds on mobile'),
('701b8346-d65f-5a12-b275-aab91f961702', '3339ed5b-e48d-5d43-9c46-eed646f815cb', 1, 'The app has a bug'),
('55ee5e63-2f39-5b35-93ac-d02293917d79', '3339ed5b-e48d-5d43-9c46-eed646f815cb', 2, 'The app is fine'),
('9cd5c946-53ab-5d74-9d2c-c46af7d6bac2', '3339ed5b-e48d-5d43-9c46-eed646f815cb', 3, 'Customers complain'),
('18feee84-abf4-5b17-984f-11e05e6b7fb9', '0dbca34a-50d0-58de-b0e0-d39ffcebe6d5', 0, 'Only the minimum value'),
('a8f8cd6a-25b4-59dc-81f4-ed2bab71591c', '0dbca34a-50d0-58de-b0e0-d39ffcebe6d5', 1, 'Only the maximum value'),
('383a3f14-0e99-599b-bdd4-ccbcbeca9a97', '0dbca34a-50d0-58de-b0e0-d39ffcebe6d5', 2, 'Values at and just beyond each boundary'),
('3a637567-b4fe-511a-9bca-f196775d94e7', '0dbca34a-50d0-58de-b0e0-d39ffcebe6d5', 3, 'Random values only'),
('46ed42d4-207e-59a5-8a3b-4050be8b074b', '817c520f-3572-51e9-9d1a-53fd4b70db8c', 0, 'Identify who is affected, their influence and their interests'),
('6c538b74-f861-5d05-92c5-fd7ebbde936e', '817c520f-3572-51e9-9d1a-53fd4b70db8c', 1, 'Rank the team'),
('7a9a3d57-9d0f-5c4c-ab0a-dd3bbbf7d4d1', '817c520f-3572-51e9-9d1a-53fd4b70db8c', 2, 'Measure performance'),
('65bc357b-5455-5e0d-bd03-149512cdbb92', '817c520f-3572-51e9-9d1a-53fd4b70db8c', 3, 'Document code')
ON CONFLICT (id) DO UPDATE SET
  option_text = EXCLUDED.option_text;

INSERT INTO question_options (id, question_id, option_order, option_text)
VALUES
('4fb3c369-aee1-5b17-9e98-3cb59bd93472', 'cfe67c31-969a-5d2c-b6ca-8010b254dbdb', 0, 'Ignore one of them'),
('6bf04fd8-4e32-5bb4-b697-8da89882e0a4', 'cfe67c31-969a-5d2c-b6ca-8010b254dbdb', 1, 'Implement both definitions fully'),
('7810e5b5-2c06-51e6-a3f4-6a96d02617b9', 'cfe67c31-969a-5d2c-b6ca-8010b254dbdb', 2, 'Delay indefinitely'),
('faf8203f-3bf8-5f20-8f6b-d4cf3edba075', 'cfe67c31-969a-5d2c-b6ca-8010b254dbdb', 3, 'Ask both to agree on explicit success criteria'),
('493f789f-ff51-5c3b-b55a-74f0b6d2a254', 'dd21b3e5-086f-5c1b-8ca0-7a7f2f84ed9f', 0, 'The plan is feasible'),
('0a57de6c-8090-535f-a504-d1dff7b89074', 'dd21b3e5-086f-5c1b-8ca0-7a7f2f84ed9f', 1, 'The plan exceeds budget by 50 hours and must be cut or resourced'),
('bf2608e0-80bf-59b5-aa84-f8971f6ddce7', 'dd21b3e5-086f-5c1b-8ca0-7a7f2f84ed9f', 2, 'The plan is correct as written'),
('29cf57fa-7c7c-5df4-bab6-2613d2169e50', 'dd21b3e5-086f-5c1b-8ca0-7a7f2f84ed9f', 3, 'The budget can be ignored'),
('c1ff4fbb-a7c0-500f-a4a2-e873b581bf7a', 'c315b21c-8b20-531b-8863-647f4b91f467', 0, 'The requirement lacks a measurable threshold and needs quantification'),
('17a235e6-0012-5685-b5bc-db8c8ca7e1be', 'c315b21c-8b20-531b-8863-647f4b91f467', 1, 'The requirement is testable as written'),
('483ad975-bcbf-5680-bd54-2f0a4435c53c', 'c315b21c-8b20-531b-8863-647f4b91f467', 2, 'Disagreement means the requirement should be dropped'),
('2285cb95-d3e3-5de9-a284-8a4887a6af66', 'c315b21c-8b20-531b-8863-647f4b91f467', 3, 'The fastest interpretation should be used'),
('d453bfe4-4324-513d-8502-c6b78aa8a2ed', '41d78315-966d-5f38-9e46-c27cda1d5ed4', 0, 'Delayed warehouse shipment'),
('83256847-0c67-5f19-a4a5-21b89325c8c1', '41d78315-966d-5f38-9e46-c27cda1d5ed4', 1, 'Picker on leave'),
('3fd336bb-76d1-5ff6-91f8-4eb86fc42bb2', '41d78315-966d-5f38-9e46-c27cda1d5ed4', 2, 'No backup rule defined in the scheduling process'),
('cb0ab347-ecc4-5412-bd37-613d3e290122', '41d78315-966d-5f38-9e46-c27cda1d5ed4', 3, 'Late order'),
('e25a5ab5-dc80-5a73-bbf7-93d35172be03', 'f44fb3e5-02ea-587e-a687-14287cf8d56f', 0, 'High load'),
('97a0df20-a93a-5e8a-a063-99b692b2e66f', 'f44fb3e5-02ea-587e-a687-14287cf8d56f', 1, 'The monitoring threshold'),
('b20f9105-db50-5c8c-83be-02fd5cdd96da', 'f44fb3e5-02ea-587e-a687-14287cf8d56f', 2, 'The deploy process'),
('d4fa00cd-0697-550c-9ce8-756e2e6e13ba', 'f44fb3e5-02ea-587e-a687-14287cf8d56f', 3, 'The missing null check in the code change'),
('4d2d91ee-e07a-5347-9469-13c780466264', '732eb59f-7283-58b9-a9b1-7f0bc23073bb', 0, 'A functional requirement'),
('9ad58caf-25d9-585b-bfa2-ec9863182333', '732eb59f-7283-58b9-a9b1-7f0bc23073bb', 1, 'A constraint on the operational environment'),
('eaf67187-254a-5b32-a1d6-d9e98ab92bd6', '732eb59f-7283-58b9-a9b1-7f0bc23073bb', 2, 'A stakeholder interview'),
('720d6661-27cc-55a3-9187-01be2d11705d', '732eb59f-7283-58b9-a9b1-7f0bc23073bb', 3, 'A non-functional preference'),
('54c742ea-9ce0-5f72-be59-00eb94d0bf33', '07ebea49-0bfb-56be-93ef-c7814c582b65', 0, 'Root cause analysis'),
('4e5d567d-f679-5bef-858e-a93544c75313', '07ebea49-0bfb-56be-93ef-c7814c582b65', 1, '5 Whys'),
('ff6c37a3-5be9-5915-8ebd-de6b3086e01d', '07ebea49-0bfb-56be-93ef-c7814c582b65', 2, 'Comparing stakeholder requirements side by side'),
('8b60f331-61c5-5e3e-9e33-6aa9c2a1b478', '07ebea49-0bfb-56be-93ef-c7814c582b65', 3, 'Fishbone diagram'),
('f01bdb37-6665-5cf7-bcd9-d9f096e93372', '888ccc67-3141-534d-8101-46667c6d37fb', 0, 'One valid email only'),
('b4e2851a-8293-5630-a5af-16e30e96a62e', '888ccc67-3141-534d-8101-46667c6d37fb', 1, 'Empty field, maximum length, invalid character, missing domain, unicode and trailing spaces'),
('1f4ca95c-4cea-54c5-b42a-ce0cd72e9cd7', '888ccc67-3141-534d-8101-46667c6d37fb', 2, 'Any 10 random strings'),
('db29f1e9-321c-5e67-9e47-072cefa6aa37', '888ccc67-3141-534d-8101-46667c6d37fb', 3, 'Only emails from the corporate domain'),
('f43ded9a-e5c3-576b-8873-aff3f612e9a1', '78e6e12e-6688-5544-a68f-ed442ac00bc3', 0, 'Cost is known; competitor pricing is unknown; regulator approval is an assumption'),
('62397723-5fcb-5bf5-90b2-50ae1ac5b5b8', '78e6e12e-6688-5544-a68f-ed442ac00bc3', 1, 'All three are unknowns'),
('0b77f41e-e467-56d9-bd1c-9fecaf91aeed', '78e6e12e-6688-5544-a68f-ed442ac00bc3', 2, 'All three are knowns'),
('8d594b45-d680-599d-bb3a-7667a831f08f', '78e6e12e-6688-5544-a68f-ed442ac00bc3', 3, 'Cost is unknown; competitor pricing is known; regulator approval is a fact'),
('ee8f67b1-6bff-5ee0-b345-6dc83ddae2d9', '61d4b5c5-ad36-5dd4-8036-8adb744d910a', 0, '2,000'),
('684aee1b-fc7b-52f9-9e8c-50492ba26925', '61d4b5c5-ad36-5dd4-8036-8adb744d910a', 1, '20,000'),
('39448d9f-cb96-5119-8eaa-ef94f3ac486a', '61d4b5c5-ad36-5dd4-8036-8adb744d910a', 2, '10,000'),
('16a7facc-64a7-54b1-9aa3-b560f06038d2', '61d4b5c5-ad36-5dd4-8036-8adb744d910a', 3, '200'),
('5adb5810-3441-557f-bc39-930cee7dc98b', '235376dd-7eab-5cad-ad40-42e446888700', 0, 'Number of users'),
('dd5373ba-c749-567d-a738-2684458eeeb5', '235376dd-7eab-5cad-ad40-42e446888700', 1, 'Server disk space'),
('b2496b02-1e25-5d46-9a0a-a59ab4d893d1', '235376dd-7eab-5cad-ad40-42e446888700', 2, 'Team size'),
('60bc4c8d-cafd-5e9a-9f45-66f6129fa81f', '235376dd-7eab-5cad-ad40-42e446888700', 3, 'Response time with and without the query optimised'),
('b079cb88-1832-5693-b7d5-b121bea6ae29', '0a25d03b-a72d-5d28-b2df-5af642384cfa', 0, 'Its premises are true'),
('842d0c61-71d2-517d-8a41-abe8421301cb', '0a25d03b-a72d-5d28-b2df-5af642384cfa', 1, 'It is persuasive to most people'),
('3a163c58-e486-5d4c-ad85-7f68c5ee3657', '0a25d03b-a72d-5d28-b2df-5af642384cfa', 2, 'Its conclusion follows necessarily from its premises'),
('36f2bf7a-efd9-5d96-b0fb-39e0ef3559ca', '0a25d03b-a72d-5d28-b2df-5af642384cfa', 3, 'It reaches a true conclusion'),
('d9eaff1c-efc0-5a42-9a4b-ad92aab0f6d5', '14e7a3e3-e253-51d2-b2b1-cb459209e4b8', 0, 'Antecedent'),
('34eccc33-5820-5a13-8c7e-161526fd39e5', '14e7a3e3-e253-51d2-b2b1-cb459209e4b8', 1, 'Consequent'),
('9e23e835-463a-53fc-b90f-58bf9bc18d67', '14e7a3e3-e253-51d2-b2b1-cb459209e4b8', 2, 'Premise'),
('cbad897c-54bd-52e3-b8e6-2f3fd3384622', '14e7a3e3-e253-51d2-b2b1-cb459209e4b8', 3, 'Negation'),
('8c9653b4-7120-58ee-9fce-f106bfd76a3f', '12bd7d00-5f78-5f6a-a4be-5239b0f65743', 0, 'Modus tollens'),
('ab6e2a0e-3938-55ce-ad61-337dd936cd5d', '12bd7d00-5f78-5f6a-a4be-5239b0f65743', 1, 'Affirming the consequent'),
('a633dfdd-4dd6-5164-836c-13daf720ea9f', '12bd7d00-5f78-5f6a-a4be-5239b0f65743', 2, 'Denying the antecedent'),
('39dbe589-f883-57e4-ac3f-cf40257408ff', '12bd7d00-5f78-5f6a-a4be-5239b0f65743', 3, 'Modus ponens'),
('3698ec20-1dbc-5d6a-ba46-b3d604959edb', 'cae47c85-e8cb-5586-a241-6e9c985b6d27', 0, 'Modus tollens'),
('7043d796-1c8a-5f7c-be21-b6bb623b393d', 'cae47c85-e8cb-5586-a241-6e9c985b6d27', 1, 'Modus ponens'),
('33825102-014b-5c9f-a8df-c05d31183a3d', 'cae47c85-e8cb-5586-a241-6e9c985b6d27', 2, 'Affirming the consequent'),
('67bb1acb-74aa-5fd5-8ce0-ab538d8ee81f', 'cae47c85-e8cb-5586-a241-6e9c985b6d27', 3, 'Disjunctive syllogism'),
('330710bf-e6fb-59ea-9507-60f9d629e5e5', '26882bb3-a698-53cc-a16a-91a46a066ab0', 0, 'If P then not Q'),
('cc847fe8-f203-567c-9354-ea0e8e614fd6', '26882bb3-a698-53cc-a16a-91a46a066ab0', 1, 'If Q then P'),
('632c2655-4d9e-5d4e-b884-9e821e12ba77', '26882bb3-a698-53cc-a16a-91a46a066ab0', 2, 'If not Q then not P'),
('54bc6813-1210-56d9-8902-78a107d98996', '26882bb3-a698-53cc-a16a-91a46a066ab0', 3, 'If not P then not Q'),
('d0e30d41-6bf0-5c6d-8018-600712408d0f', '34ee44a0-031e-5fdb-92b2-cbaeafbf8aba', 0, 'If not Q then not P'),
('f2eeaf18-30f5-5ef9-9245-4c072de34e32', '34ee44a0-031e-5fdb-92b2-cbaeafbf8aba', 1, 'If Q then P'),
('70a01f60-6d90-58bc-b422-62d7fdcba736', '34ee44a0-031e-5fdb-92b2-cbaeafbf8aba', 2, 'If not P then not Q'),
('5b51e271-0750-5206-824d-1bbd08e6e644', '34ee44a0-031e-5fdb-92b2-cbaeafbf8aba', 3, 'P and not Q'),
('9a4eb4f8-9134-5b47-a9a4-e02939a9fb3b', 'a645a103-b1e6-5d80-979f-529154c2af58', 0, 'No engineers are graduates'),
('7f05d764-4ce5-55a0-88de-5dbb3aecbe7b', 'a645a103-b1e6-5d80-979f-529154c2af58', 1, 'All graduates are engineers'),
('4e68e807-e5f2-5c2a-b71b-155361817e14', 'a645a103-b1e6-5d80-979f-529154c2af58', 2, 'Some engineers are not graduates'),
('f5119e93-9457-5efc-9418-f835a98980f3', 'a645a103-b1e6-5d80-979f-529154c2af58', 3, 'Some graduates are not engineers'),
('ba9b128c-3f46-5699-bc3b-865b7f570dc4', '8690fa90-5696-5521-9617-4849bc305d67', 0, 'None at all'),
('0de81b16-4d65-548f-83b1-97024b9049a7', '8690fa90-5696-5521-9617-4849bc305d67', 1, 'All without exception'),
('631fed8c-af09-5d2e-bbc0-658ee8c9d3d7', '8690fa90-5696-5521-9617-4849bc305d67', 2, 'At least one'),
('c2390c4e-968d-5175-8523-fe7c0ac83286', '8690fa90-5696-5521-9617-4849bc305d67', 3, 'Exactly one'),
('5674ddf9-a416-53cc-ad36-1b349d2781bb', '784ce878-5ca5-53b9-8978-bb1af8d105be', 0, 'Valid'),
('1b3246fe-73f4-553d-8546-2f39fbb12f1f', '784ce878-5ca5-53b9-8978-bb1af8d105be', 1, 'Invalid because it has three terms'),
('eb1a1738-d4dc-5397-bb57-0cb15c2645a4', '784ce878-5ca5-53b9-8978-bb1af8d105be', 2, 'Invalid because the conclusion is false'),
('b9aa3bad-67d0-5f2f-8389-5817136593d8', '784ce878-5ca5-53b9-8978-bb1af8d105be', 3, 'Invalid because it uses ''all'' twice'),
('9db0db34-a589-5ed9-91bb-7b9cf92b1256', 'cadb6b0d-49eb-523f-b7b2-6708e53ebd16', 0, 'Valid'),
('9125d562-d08d-55a0-891b-5a1784f00a99', 'cadb6b0d-49eb-523f-b7b2-6708e53ebd16', 1, 'Invalid'),
('7f7a1705-9a2a-501c-a4c7-861d6c4dc332', 'cadb6b0d-49eb-523f-b7b2-6708e53ebd16', 2, 'Sound'),
('2879a325-46f3-5692-8d5b-ec133c8a2823', 'cadb6b0d-49eb-523f-b7b2-6708e53ebd16', 3, 'A tautology'),
('87971111-52de-5c7f-9f49-1c17d29ac269', '7ee0cf4b-5f33-5b25-8ef1-62478db0b92f', 0, 'Invalid'),
('fab478ab-401d-5675-b787-ff0cec39f192', '7ee0cf4b-5f33-5b25-8ef1-62478db0b92f', 1, 'Valid'),
('dc6516be-b0e2-5c08-a853-9bd03bc5252e', '7ee0cf4b-5f33-5b25-8ef1-62478db0b92f', 2, 'Invalid due to a missing premise'),
('c3627861-352c-5a6d-a6bf-9fe37bc4b790', '7ee0cf4b-5f33-5b25-8ef1-62478db0b92f', 3, 'Unsound'),
('f7dcf3aa-9e19-512a-9a76-bde772276e33', '44c45215-e160-5129-bfa4-670a029e42d6', 0, '24'),
('ebc152c7-413e-5313-8a36-f126b81f59a4', '44c45215-e160-5129-bfa4-670a029e42d6', 1, '18'),
('a0979eaf-7057-5f4e-8acc-446a3b70323c', '44c45215-e160-5129-bfa4-670a029e42d6', 2, '32'),
('f4663815-a650-5b9c-b111-c231b55cbc54', '44c45215-e160-5129-bfa4-670a029e42d6', 3, '20'),
('fac3c6cf-6575-5481-8db3-f8081eff15be', '4015483d-31ed-5294-9dd8-7d0192146097', 0, '20'),
('34cf7f76-9dae-5577-a546-63e6de310db3', '4015483d-31ed-5294-9dd8-7d0192146097', 1, '25'),
('a787abc1-bcf8-5067-b1f5-48c9ebbbc9fa', '4015483d-31ed-5294-9dd8-7d0192146097', 2, '24'),
('55f2d009-240f-5901-8fc0-8ac5e4bfd7b9', '4015483d-31ed-5294-9dd8-7d0192146097', 3, '36'),
('8e02c607-74fd-5a6f-88eb-138795370300', 'b750e242-0cec-58be-b04e-c22ad7affffc', 0, 'H'),
('38da5633-5849-5a76-a3c9-9a0c1da74a3d', 'b750e242-0cec-58be-b04e-c22ad7affffc', 1, 'J'),
('16cb61bf-d7b8-5d63-b181-f9997589ff10', 'b750e242-0cec-58be-b04e-c22ad7affffc', 2, 'I'),
('f6557872-775b-5698-af76-295a885f1aed', 'b750e242-0cec-58be-b04e-c22ad7affffc', 3, 'K'),
('41db4a51-452d-56fe-af3e-01710097e0e2', '0e70bb39-116a-52cd-883b-12c3bae5a217', 0, 'Apple'),
('b2ebc635-aec6-58ef-98bf-8b8afd6f6251', '0e70bb39-116a-52cd-883b-12c3bae5a217', 1, 'Banana'),
('101be10d-ab57-5be7-b7a4-373586b0ef31', '0e70bb39-116a-52cd-883b-12c3bae5a217', 2, 'Carrot'),
('a92e2135-6f60-519b-84d3-3d74a40bd6e1', '0e70bb39-116a-52cd-883b-12c3bae5a217', 3, 'Mango'),
('ddd0fa62-3959-5f9c-8a26-a47ea503d8d0', 'acc282c7-c81f-5c00-94e1-2c9e05dfb85e', 0, '3'),
('c7213504-d671-50cc-b070-2bec08fa3fc6', 'acc282c7-c81f-5c00-94e1-2c9e05dfb85e', 1, '5'),
('27ebe4ef-6973-58b0-9edd-863de494247c', 'acc282c7-c81f-5c00-94e1-2c9e05dfb85e', 2, '9'),
('b505f4bc-485a-5924-93dc-6b07e1ad0ba1', 'acc282c7-c81f-5c00-94e1-2c9e05dfb85e', 3, '11'),
('af625756-ee00-515e-aa40-4aed29ba230f', 'ab8abb68-e852-59d8-a649-b40325f1e1da', 0, 'Sock'),
('48d226a2-d6dd-5002-aed3-4ac4fa1ee2ad', 'ab8abb68-e852-59d8-a649-b40325f1e1da', 1, 'Hat'),
('74b2598e-bba0-52f6-ba3b-3101143c881b', 'ab8abb68-e852-59d8-a649-b40325f1e1da', 2, 'Scarf'),
('d4b6a496-7d6b-54ff-a923-d550549155e1', 'ab8abb68-e852-59d8-a649-b40325f1e1da', 3, 'Belt'),
('36ac3a9a-de0c-5576-9652-4e2026f76042', '15c24fe3-26f2-557c-97be-b9313ed90cb8', 0, 'Student'),
('6780f844-e0e5-51b7-a7ef-9a2313871147', '15c24fe3-26f2-557c-97be-b9313ed90cb8', 1, 'Book'),
('2cda2e75-56af-5985-ac8a-4e6f1505dac3', '15c24fe3-26f2-557c-97be-b9313ed90cb8', 2, 'School'),
('b642afcf-fef2-58b9-b4ef-fc1118caa03f', '15c24fe3-26f2-557c-97be-b9313ed90cb8', 3, 'Chalk'),
('363cf45a-9a82-570d-8538-431f31c8c302', '5d8155b0-7258-5167-9e1b-d881bb8d84a5', 0, 'EPH'),
('aad5be29-74ea-5e65-9a17-b79eaacf9d77', '5d8155b0-7258-5167-9e1b-d881bb8d84a5', 1, 'CNG'),
('c1a59276-bd17-55b9-9041-6d576bfb4913', '5d8155b0-7258-5167-9e1b-d881bb8d84a5', 2, 'FQI'),
('faf34a0f-039c-51c1-b05e-b97a5f843fec', '5d8155b0-7258-5167-9e1b-d881bb8d84a5', 3, 'DPH'),
('3d967345-064a-5c24-8e14-9cbae1fdb02c', 'e48f5f1c-a340-5556-a989-92b54ac9755e', 0, 'North'),
('aaadcefb-b95e-555c-b900-92939c683e4a', 'e48f5f1c-a340-5556-a989-92b54ac9755e', 1, 'East'),
('d2ada34f-d7d6-5bd8-ba94-696fb9250786', 'e48f5f1c-a340-5556-a989-92b54ac9755e', 2, 'West'),
('0d0521ab-22b1-5b75-a3ff-2e2d723327b6', 'e48f5f1c-a340-5556-a989-92b54ac9755e', 3, 'South'),
('559a8b0c-d7b7-5f01-87df-53f1847cce2e', '7b78039c-6c25-5a40-8f47-43f24ead47f1', 0, 'Maternal uncle'),
('0348addd-d0b0-5f1a-8cff-8fd5f5219f9b', '7b78039c-6c25-5a40-8f47-43f24ead47f1', 1, 'Father'),
('d6b00b30-cd79-5ee5-a762-01a08545a547', '7b78039c-6c25-5a40-8f47-43f24ead47f1', 2, 'Brother'),
('9cec1901-9299-5c9c-81ed-282c7a6f1246', '7b78039c-6c25-5a40-8f47-43f24ead47f1', 3, 'Cousin'),
('e42940ce-9411-593b-8181-b048fcc80904', 'ae38da8d-114f-5c1a-8e89-e4463dba0933', 0, 'True'),
('6075eb5a-f17b-53d7-bda9-27a0e4c18ea5', 'ae38da8d-114f-5c1a-8e89-e4463dba0933', 1, 'False'),
('421f56b3-6116-544f-8cfa-1c7a0a68646c', 'ae38da8d-114f-5c1a-8e89-e4463dba0933', 2, 'Undefined'),
('60d268f2-92de-534f-b9e7-3c0011a5c02c', 'ae38da8d-114f-5c1a-8e89-e4463dba0933', 3, 'Depends on order'),
('aaced80e-a508-5441-9eab-8a57de1dfc4c', '59802996-eee4-5481-a34f-b263ad6bbad7', 0, 'False'),
('6c0bcd8b-5d81-5462-88e4-5a80a70b5e47', '59802996-eee4-5481-a34f-b263ad6bbad7', 1, 'Undefined'),
('c44104ba-db68-5ea8-ab2a-60c5f2953d24', '59802996-eee4-5481-a34f-b263ad6bbad7', 2, 'True'),
('03162d2d-13c8-50fb-ab20-847fc2a9435f', '59802996-eee4-5481-a34f-b263ad6bbad7', 3, 'Depends on order'),
('adadca2d-d96b-53c8-a858-95049a5092df', 'a282dbc4-e981-58b1-b51c-7da3ce161982', 0, 'Conjunction'),
('dbff1d35-0d15-5034-85e4-b50cf8e5767d', 'a282dbc4-e981-58b1-b51c-7da3ce161982', 1, 'Conditional'),
('9b3ba3d5-78b5-589c-b716-6612303c6c74', 'a282dbc4-e981-58b1-b51c-7da3ce161982', 2, 'Biconditional'),
('9a4b1b25-49ad-51ad-8e68-73441d852b5a', 'a282dbc4-e981-58b1-b51c-7da3ce161982', 3, 'Disjunction'),
('85941f72-0096-5761-b507-b0ae510b38a7', '9a7b3007-5f78-53c5-bfee-69f9ccec7b6b', 0, 'P whenever Q, and Q whenever P'),
('e3ed4440-4626-5b54-9c0e-af6b915cae17', '9a7b3007-5f78-53c5-bfee-69f9ccec7b6b', 1, 'P and Q are unrelated'),
('00a8fde6-fc9b-5595-b71b-04100fb320b3', '9a7b3007-5f78-53c5-bfee-69f9ccec7b6b', 2, 'Only one of P or Q can be true'),
('1bf7e05a-c050-525f-a32a-a48101390f46', '9a7b3007-5f78-53c5-bfee-69f9ccec7b6b', 3, 'P is true but Q is false'),
('b17801dd-e6fa-5b6f-86cc-6b2c74bd5bcf', 'bd1f3fdb-9f53-5b6a-afba-abece6ad3075', 0, 'Particular negative'),
('21788bb8-57fd-5ecd-b58e-730171fd8293', 'bd1f3fdb-9f53-5b6a-afba-abece6ad3075', 1, 'Universal affirmative'),
('ac75b322-e369-5078-b2da-4b936c333b41', 'bd1f3fdb-9f53-5b6a-afba-abece6ad3075', 2, 'Particular affirmative'),
('38b85772-1458-5bf6-8fe8-e6dc1ece3a1a', 'bd1f3fdb-9f53-5b6a-afba-abece6ad3075', 3, 'Universal negative'),
('898a02e5-ef6c-58d2-abab-016fb52af89b', '3ab5209e-581c-5fe0-8dea-eb55a93a9570', 0, 'All birds can fly'),
('abda9e36-4bf4-5d16-8c06-c7122311ff8e', '3ab5209e-581c-5fe0-8dea-eb55a93a9570', 1, 'Some birds can fly'),
('c43925ee-b137-5f5a-96f8-6902a492c911', '3ab5209e-581c-5fe0-8dea-eb55a93a9570', 2, 'No birds can fly'),
('ec6676a2-8d66-5060-b6b9-f2dd5c661f1e', '3ab5209e-581c-5fe0-8dea-eb55a93a9570', 3, 'All birds cannot fly'),
('41cf0c98-fe6c-5c75-a668-f05041dfec7c', 'a088e6d8-dbb3-5398-ac59-a9bcc6da16c9', 0, 'The claim being argued for'),
('3bf1d68c-be90-5cd5-95f4-437dd8d93255', 'a088e6d8-dbb3-5398-ac59-a9bcc6da16c9', 1, 'A statement offered as support'),
('37c0b3ec-02ef-5586-b880-c13ad8bdde8b', 'a088e6d8-dbb3-5398-ac59-a9bcc6da16c9', 2, 'A rhetorical question'),
('d179d15f-dae7-5ac8-81d7-7807b91b8079', 'a088e6d8-dbb3-5398-ac59-a9bcc6da16c9', 3, 'An unrelated detail'),
('eaa76bc6-2ae2-5cb5-9dab-ff42d3bc4259', '657f8be3-300e-5968-b9aa-9b49461610bb', 0, 'Sound'),
('c7970fef-ebdc-5f4c-9dd5-0882ced2cd84', '657f8be3-300e-5968-b9aa-9b49461610bb', 1, 'Valid but not sound'),
('6b7eba93-43e3-5ff3-870d-2a7e9dd340cd', '657f8be3-300e-5968-b9aa-9b49461610bb', 2, 'Invalid'),
('027b9b80-faaa-54eb-9c9b-ae23fc0c1a90', '657f8be3-300e-5968-b9aa-9b49461610bb', 3, 'Persuasive'),
('37b8231c-df3c-5a3b-89ff-bc9e2a591fca', '05cb555e-3f43-52dd-b329-86544113dc39', 0, 'Deduction'),
('27629a1a-414c-534b-a7ab-9226229deaa6', '05cb555e-3f43-52dd-b329-86544113dc39', 1, 'Induction'),
('a77f7b04-1dba-54fa-9b79-fe54115c3a35', '05cb555e-3f43-52dd-b329-86544113dc39', 2, 'Abduction'),
('36efbed0-1199-526f-b8c2-7c42385bff2e', '05cb555e-3f43-52dd-b329-86544113dc39', 3, 'Equivocation'),
('cb94e067-c89f-543c-8545-25990975713d', '32ac77e5-855a-5765-8cf0-235010078d30', 0, 'Some pilots are engineers'),
('1c34cca1-d399-58a9-b0c7-c31dc071ba0c', '32ac77e5-855a-5765-8cf0-235010078d30', 1, 'All engineers are pilots'),
('1738a3b6-5000-51ae-bd52-f882b27b1ec3', '32ac77e5-855a-5765-8cf0-235010078d30', 2, 'No pilot is an engineer'),
('a262455e-9d8a-5537-bcc1-1191aecba119', '32ac77e5-855a-5765-8cf0-235010078d30', 3, 'Nothing necessarily follows about pilots being engineers'),
('7cdece0d-9020-5933-9874-358ab3640231', '09dd57cf-de22-5d12-bd49-a0cb6c2526ee', 0, '38'),
('7b6072c6-6357-541f-ae62-305ff080c7b3', '09dd57cf-de22-5d12-bd49-a0cb6c2526ee', 1, '40'),
('807d7691-47ef-57fb-ae77-5de12da5f0df', '09dd57cf-de22-5d12-bd49-a0cb6c2526ee', 2, '42'),
('02f6ed9c-6075-503d-9b24-7f18eece87dd', '09dd57cf-de22-5d12-bd49-a0cb6c2526ee', 3, '36'),
('fcaa7374-b270-5057-9bfd-3980b43cc484', 'bc5dfa48-1564-56c0-bd35-561cf003c4e2', 0, '49'),
('44c3df2c-d356-53be-b35e-4fd3721ad99a', 'bc5dfa48-1564-56c0-bd35-561cf003c4e2', 1, '42'),
('f7a31fa8-5fcf-568e-8b07-58baa2574001', 'bc5dfa48-1564-56c0-bd35-561cf003c4e2', 2, '56'),
('42b229c5-72a6-5ffe-b709-2362b9cb2a2e', 'bc5dfa48-1564-56c0-bd35-561cf003c4e2', 3, '35'),
('a2030f04-7338-5e17-98ff-6776c30edeca', 'd1e1c9a9-9624-5680-9fdf-3bcafad3abec', 0, 'If the upload is slow, the file is large'),
('4be5af85-948e-58c9-b4de-1343e1d175f7', 'd1e1c9a9-9624-5680-9fdf-3bcafad3abec', 1, 'If the file is not large, the upload is not slow'),
('69ac06da-b2d3-5de8-896d-fff8d5d3bedc', 'd1e1c9a9-9624-5680-9fdf-3bcafad3abec', 2, 'If the upload is not slow, the file is not large'),
('eb527872-426b-5e78-83d1-30eaa5b8ece7', 'd1e1c9a9-9624-5680-9fdf-3bcafad3abec', 3, 'The file is large and the upload is not slow'),
('89ecc4ab-4934-5f66-ae51-faeaf9b128ce', '2fba71b7-ec65-5489-bb52-1e6517a4313e', 0, 'DBU'),
('311d16ce-836b-564d-8ea7-e00edadeac47', '2fba71b7-ec65-5489-bb52-1e6517a4313e', 1, 'BZS'),
('3267f3fc-8835-54b3-9fd7-3f47ad8c7176', '2fba71b7-ec65-5489-bb52-1e6517a4313e', 2, 'DAT'),
('8d200db4-78c3-5da9-9fd9-dd14ca48a031', '2fba71b7-ec65-5489-bb52-1e6517a4313e', 3, 'DCV'),
('8d7b15ef-2aba-5379-a0fc-9a8bc18d5353', '3971bc2f-9342-5fbd-82f1-735305702151', 0, 'Ali'),
('a2000c6d-c286-52c9-b072-9555a9593e68', '3971bc2f-9342-5fbd-82f1-735305702151', 1, 'Sara'),
('7f61a78c-6b74-5b70-9788-47517082f2f2', '3971bc2f-9342-5fbd-82f1-735305702151', 2, 'The third friend'),
('5ce7483f-cb9e-5189-854b-6a8c9201da3b', '3971bc2f-9342-5fbd-82f1-735305702151', 3, 'Cannot be determined'),
('74631635-2d21-5301-9b4d-f8abe62a56bf', 'e222c8cd-7b29-514c-b85a-7dc8f6efaca3', 0, '5 km'),
('a1822726-2696-5c83-8b28-9c21ddf54139', 'e222c8cd-7b29-514c-b85a-7dc8f6efaca3', 1, '7 km'),
('c4bc7a81-0909-55c2-977d-b4a0140f87b5', 'e222c8cd-7b29-514c-b85a-7dc8f6efaca3', 2, '1 km'),
('51dea0c5-de59-5794-a6d4-a50a92ce2c09', 'e222c8cd-7b29-514c-b85a-7dc8f6efaca3', 3, '4 km'),
('c7aadd81-659c-5729-a802-0c6510d1bf86', 'e5a8e95e-58af-5a2c-b31b-c4f77b560dd6', 0, 'The course is interesting'),
('3ca19539-b8ce-51bc-a1ad-7846a402eca7', 'e5a8e95e-58af-5a2c-b31b-c4f77b560dd6', 1, 'Employees have access to the course'),
('e674f507-1b83-5097-afee-7928ae338c33', 'e5a8e95e-58af-5a2c-b31b-c4f77b560dd6', 2, 'The course is expensive'),
('9b21e585-c74a-5669-81fe-5e39c9141f6e', 'e5a8e95e-58af-5a2c-b31b-c4f77b560dd6', 3, 'Some employees already know the material'),
('26d6f250-2041-5b0a-96c5-f566b747a822', '980e3e09-b7a4-55a4-a996-e07246a33d46', 0, '36'),
('5e1fc26f-a00b-5117-93b7-d71bd6439b30', '980e3e09-b7a4-55a4-a996-e07246a33d46', 1, '38'),
('3b2c4249-67e0-506a-a004-fb027e001cec', '980e3e09-b7a4-55a4-a996-e07246a33d46', 2, '40'),
('63fd67bf-4ad5-562a-bae9-4bc294ec7490', '980e3e09-b7a4-55a4-a996-e07246a33d46', 3, '34'),
('da7add62-b3d5-530e-acab-39ca1ee0ae77', '6aaa21f9-57bc-5c27-8042-8198d88f41f4', 0, 'The meeting is on Tuesday'),
('18be3b25-8434-5518-92fc-e25a536f2782', '6aaa21f9-57bc-5c27-8042-8198d88f41f4', 1, 'The meeting is on neither day'),
('9a22c5c7-1c88-5c4f-b642-fa7d5d056ada', '6aaa21f9-57bc-5c27-8042-8198d88f41f4', 2, 'The meeting is on both days'),
('5a7b69ae-0fad-53a9-aa53-29745e3b4f8e', '6aaa21f9-57bc-5c27-8042-8198d88f41f4', 3, 'Nothing follows'),
('3e052399-6afe-5140-a95b-2e3c6f4364c6', '05018c5f-277b-5c69-9269-43c43259914f', 0, 'not P and not Q'),
('fdad01a1-e1e9-5710-b12c-7d35e6b50b98', '05018c5f-277b-5c69-9269-43c43259914f', 1, 'P or Q'),
('3095a3bd-6bc4-5075-9c9b-a77c8a6aeb07', '05018c5f-277b-5c69-9269-43c43259914f', 2, 'not P or not Q'),
('347919a2-59c1-54fe-8981-1c4a39f422d9', '05018c5f-277b-5c69-9269-43c43259914f', 3, 'P and not Q'),
('f5be04e2-f1f3-54f4-8685-de5b2c5497f3', '4ddeb122-cfb0-575d-874c-3cf170875c15', 0, 'Experts can disagree, and agreement is not evidence of truth'),
('6f21b41e-83fa-5f9b-8d36-638a1928ce97', '4ddeb122-cfb0-575d-874c-3cf170875c15', 1, 'Experts are always wrong'),
('efcf8892-436a-5192-a9ea-75848555cc56', '4ddeb122-cfb0-575d-874c-3cf170875c15', 2, 'The claim is too simple'),
('aa2f4995-98d2-510d-90f4-e9b2bd8afd61', '4ddeb122-cfb0-575d-874c-3cf170875c15', 3, 'The claim was made recently'),
('71edc177-742a-5b66-ab4d-a5e0b17d0e99', '9ab1d059-8f86-50fd-895e-a5226feb7d0a', 0, 'It makes arguments always valid'),
('96201a66-be2d-5a91-819d-e270d64469b7', '9ab1d059-8f86-50fd-895e-a5226feb7d0a', 1, 'It makes the premises always true'),
('20e4c720-c47d-5ee2-ae89-082638b1cc9d', '9ab1d059-8f86-50fd-895e-a5226feb7d0a', 2, 'It makes arguments sound'),
('590b7176-79a0-5aa8-8b18-8336cfbe6676', '9ab1d059-8f86-50fd-895e-a5226feb7d0a', 3, 'It destroys the argument''s usefulness as evidence'),
('0a8471fd-e47f-52c6-b0c4-d703cc65f0a2', 'baa24870-f5ef-5f29-8aa0-3df5e1a03d5e', 0, 'Home resources correlate with both the classes and the outcome'),
('8e6875d3-a062-548c-b655-dd089e61dc67', 'baa24870-f5ef-5f29-8aa0-3df5e1a03d5e', 1, 'There is no confound'),
('8f121511-19de-58de-b1eb-6fae195a4165', 'baa24870-f5ef-5f29-8aa0-3df5e1a03d5e', 2, 'The classes cause better resources'),
('bca943b4-c4db-552f-b4c6-9716b90fd472', 'baa24870-f5ef-5f29-8aa0-3df5e1a03d5e', 3, 'The outcome causes the classes'),
('7f0d44ec-3c14-58fd-a814-bfd7ed89291a', 'ee052919-9070-5704-b880-eb50ca9191c2', 0, 'Who else believes it'),
('0e6c6fdb-2e41-5b99-b883-f63c3a9162e2', 'ee052919-9070-5704-b880-eb50ca9191c2', 1, 'How long has it been believed'),
('2e33c1b3-c136-5469-b0d2-e3306295dcf1', 'ee052919-9070-5704-b880-eb50ca9191c2', 2, 'How convincing it sounds'),
('6c29e8fb-9d21-5d78-bd57-9e1fce1a04a8', 'ee052919-9070-5704-b880-eb50ca9191c2', 3, 'What observation would prove it wrong'),
('82dd7783-968b-5663-a256-2834e05d7b39', '37be2077-c557-5a32-9239-266585945abd', 0, 'DW'),
('32ef844b-ed6e-5109-a4b4-f3495cf3a3cf', '37be2077-c557-5a32-9239-266585945abd', 1, 'DV'),
('9fa16144-6d54-53c0-9bfc-5bd22cf0fa42', '37be2077-c557-5a32-9239-266585945abd', 2, 'EW'),
('bcb50b9a-a5fe-5dcf-a369-9132f7ad26dd', '37be2077-c557-5a32-9239-266585945abd', 3, 'DX'),
('897882eb-9293-57f9-a880-c353ffaabdac', 'd42d21e2-a91e-570b-8377-b81709fdfce1', 0, 'Some A are D'),
('a5526877-12d1-5111-9b44-a7eb1585aa4c', 'd42d21e2-a91e-570b-8377-b81709fdfce1', 1, 'No A are D'),
('00a322c5-073d-5679-a3ec-a3c5d045f819', 'd42d21e2-a91e-570b-8377-b81709fdfce1', 2, 'All A are C'),
('8c49077b-ad6a-50e9-b98f-7b950de5a0ec', 'd42d21e2-a91e-570b-8377-b81709fdfce1', 3, 'Some C are not A'),
('87dfb4e0-3193-536a-9cc7-1d088fa12007', 'eeb95d20-e098-5653-b45a-bad27dae4bfa', 0, 'P or S'),
('1cce064c-e5a8-5ff2-8c1d-97db126a3abf', 'eeb95d20-e098-5653-b45a-bad27dae4bfa', 1, 'T'),
('b088446c-eb33-574b-8c15-7351171e73a6', 'eeb95d20-e098-5653-b45a-bad27dae4bfa', 2, 'Q'),
('d2a591dc-cb22-5441-9d8c-381c4634b7ae', 'eeb95d20-e098-5653-b45a-bad27dae4bfa', 3, 'R'),
('7e0627bc-36f1-5f95-b039-f75d5cc8a77c', 'd461e90c-4718-588e-99b7-0a1acbb79486', 0, 'D is A''s mother or father, or D is A''s spouse'),
('0e0075c0-d919-5d98-bb59-472efc655129', 'd461e90c-4718-588e-99b7-0a1acbb79486', 1, 'D must be male'),
('78c2ed65-a4d1-5142-b79f-a619fb3d1b74', 'd461e90c-4718-588e-99b7-0a1acbb79486', 2, 'D is A''s brother'),
('c2fd7207-c446-5684-a4c8-cc21f1b29233', 'd461e90c-4718-588e-99b7-0a1acbb79486', 3, 'D is unrelated to A'),
('77ec5875-df1a-5761-88e0-5c81810a35e8', '87b38908-f46b-5a80-868f-dcecdd0f97c7', 0, '12 km'),
('fc9ff36d-61ec-57ba-a793-94155f079082', '87b38908-f46b-5a80-868f-dcecdd0f97c7', 1, '22 km'),
('dddef839-31b4-5443-8090-53cea9c2ce48', '87b38908-f46b-5a80-868f-dcecdd0f97c7', 2, '10 km'),
('40b8811c-ce9f-5464-8122-0b7623159ffe', '87b38908-f46b-5a80-868f-dcecdd0f97c7', 3, '5 km'),
('442fbfcc-06e6-534a-8fd7-c140c5f4befb', 'ffb85bc1-1e33-5c6f-9443-f2ded6eeaa2c', 0, 'Each letter shifts forward by one'),
('5586971c-ddab-535a-b8c6-4f33434a4b7b', 'ffb85bc1-1e33-5c6f-9443-f2ded6eeaa2c', 1, 'Each letter shifts backward by one'),
('d3646f1d-c0bc-5cd8-ab96-f7a5f2efecae', 'ffb85bc1-1e33-5c6f-9443-f2ded6eeaa2c', 2, 'Vowels shift forward and consonants backward'),
('c8ad6505-ded7-534c-8bbf-1cb6c1f4974b', 'ffb85bc1-1e33-5c6f-9443-f2ded6eeaa2c', 3, 'Letters are reversed'),
('0d6c3a10-1086-58c6-8ebf-6edb86e4e339', '23a587d0-beea-5200-b614-9170be8977e2', 0, 'Odd positions double; even positions add 3'),
('8dd8a012-b7a4-56ba-baec-aa10ea66d4c6', '23a587d0-beea-5200-b614-9170be8977e2', 1, 'Both patterns add 2'),
('4bb6e467-d88c-57ae-845b-7959a519ca96', '23a587d0-beea-5200-b614-9170be8977e2', 2, 'Odd positions add 1; even positions triple'),
('58c93cbc-b069-57d7-a92d-ecff015fd820', '23a587d0-beea-5200-b614-9170be8977e2', 3, 'Odd positions double; even positions double'),
('f43aa29c-e2f3-5a99-816b-49ce7c4d435b', '9002b841-9e8b-5029-8c00-4c9aa8cd0739', 0, 'Confirming the rise was large'),
('4b4ec701-6f22-57d3-a68e-6d4ac2cd7919', '9002b841-9e8b-5029-8c00-4c9aa8cd0739', 1, 'Repeating the observation next year'),
('bdfd6b87-23c6-5415-849e-9d7b14f275d8', '9002b841-9e8b-5029-8c00-4c9aa8cd0739', 2, 'Finding another store that cut prices without a campaign saw no rise'),
('031797b3-752c-506c-bd91-cad392938931', '9002b841-9e8b-5029-8c00-4c9aa8cd0739', 3, 'Finding the campaign was expensive'),
('80a0cb9f-d93d-5a10-9dcc-1db222ff4e8d', '7e067afa-0d7f-54ac-b77f-7fa1c29b8330', 0, 'Ali'),
('1ce451b8-69b8-5f9e-bd38-6bf2d6d104df', '7e067afa-0d7f-54ac-b77f-7fa1c29b8330', 1, 'Sara'),
('282dc98c-c62c-5ca8-bc91-a6fc86e9f081', '7e067afa-0d7f-54ac-b77f-7fa1c29b8330', 2, 'The remaining student after Ali, Sara and one other take three subjects'),
('66cd0cb8-82b7-5cfc-a2ad-ca1dd0524d8c', '7e067afa-0d7f-54ac-b77f-7fa1c29b8330', 3, 'Cannot be determined'),
('4f259981-bff3-5804-9e4e-597f575008e5', '7d39c40b-db3e-58f2-8bb4-951e5323bd7e', 0, 'No good students pass'),
('89bbd74e-b80a-5ac3-adcd-ad6961572230', '7d39c40b-db3e-58f2-8bb4-951e5323bd7e', 1, 'At least one good student does not pass'),
('88ffbfdc-b62a-5603-8257-69e3ea637d1f', '7d39c40b-db3e-58f2-8bb4-951e5323bd7e', 2, 'All students who pass are good'),
('0dbaddc7-8583-546e-af5a-1950891e571c', '7d39c40b-db3e-58f2-8bb4-951e5323bd7e', 3, 'Some good students pass'),
('419891f1-da08-5b26-ade6-58c383f3b8b3', '678a73b4-ab0d-5806-838d-a649324a4233', 0, 'Memorising formulas'),
('e5a95e06-9a04-54a0-9b7e-b3b393647853', '678a73b4-ab0d-5806-838d-a649324a4233', 1, 'A process of finding a way to reach a goal from a current state'),
('f38c0a5e-1dd4-5b65-b9b9-c6a655619dfb', '678a73b4-ab0d-5806-838d-a649324a4233', 2, 'Running code until it compiles'),
('14622055-c8aa-5adb-925a-f34313b15d4e', '678a73b4-ab0d-5806-838d-a649324a4233', 3, 'Asking someone else for an answer'),
('8d776570-acf3-58ef-b29d-36df1cd04eb9', 'e9423af8-d328-572a-8c50-540191f32ff7', 0, 'A guaranteed optimal method'),
('c47ecaf7-fef1-569c-9217-bfd8cd1f3d30', 'e9423af8-d328-572a-8c50-540191f32ff7', 1, 'A rule of thumb that often helps'),
('4153839f-7858-53eb-bd16-07186f803753', 'e9423af8-d328-572a-8c50-540191f32ff7', 2, 'A mathematical proof'),
('099bf260-c5da-5e6b-bfbc-9f836a0f6d03', 'e9423af8-d328-572a-8c50-540191f32ff7', 3, 'A type of hardware'),
('78ec28f8-066a-5080-a325-c5b154b35c24', '6049d298-42cb-5728-9bb3-2ae87892c74f', 0, 'A finite sequence of unambiguous steps that solves a problem'),
('41a0e1d5-7fc7-52cc-8ae9-94f96bf152ab', '6049d298-42cb-5728-9bb3-2ae87892c74f', 1, 'Any program in any language'),
('006d89e6-9549-52aa-8844-20a216fdfd8d', '6049d298-42cb-5728-9bb3-2ae87892c74f', 2, 'A random process'),
('a266b302-5949-5713-a4e1-a5b75e35c1a8', '6049d298-42cb-5728-9bb3-2ae87892c74f', 3, 'A hardware device'),
('7ae8f5db-e61d-5631-a16b-95ff1649077e', '41109c08-6149-5349-9e13-70d4b9cd1537', 0, 'Solutions are proved optimal'),
('8b9e3694-0062-5c89-ae78-da36b5bd642f', '41109c08-6149-5349-9e13-70d4b9cd1537', 1, 'Candidates are tried until one works'),
('f883cf45-6c5c-5d0b-b6cc-b6c6118ccf94', '41109c08-6149-5349-9e13-70d4b9cd1537', 2, 'No attempts are made'),
('1371a7f4-7041-5a46-9dda-0b2973f95f18', '41109c08-6149-5349-9e13-70d4b9cd1537', 3, 'Only one attempt is allowed'),
('0a2adb3d-68eb-51df-af1e-5783357e68ee', '2ee68c28-341c-5a21-890b-05054553d624', 0, 'The start state is clear but the goal is vague'),
('7f015a41-82ac-5bd9-96de-8192ba563168', '2ee68c28-341c-5a21-890b-05054553d624', 1, 'The goal is clear but the path from the start is unclear'),
('a5ec4b2b-b44f-592d-92a1-de895b1b6e25', '2ee68c28-341c-5a21-890b-05054553d624', 2, 'There is no goal'),
('e71152fa-18ea-5d6a-b5b1-c973650131d4', '2ee68c28-341c-5a21-890b-05054553d624', 3, 'The problem has no steps'),
('25e2987a-b0ce-5e18-9e92-a626bc162177', '413a6582-61e7-526a-a691-8bc0bc167bb8', 0, 'Avoiding the problem'),
('304d3c12-6540-59ba-91b5-fede2e33d78b', '413a6582-61e7-526a-a691-8bc0bc167bb8', 1, 'Breaking it into smaller subproblems'),
('cb6868ea-066f-5a34-89c4-1e90db92dd67', '413a6582-61e7-526a-a691-8bc0bc167bb8', 2, 'Solving it twice'),
('ba22d82d-4783-5d21-81d8-fc5bf5226df3', '413a6582-61e7-526a-a691-8bc0bc167bb8', 3, 'Changing the goal'),
('debcfca9-354e-52a8-b885-c655f12e0cd1', '066eae23-d32b-51c1-b26e-b82c7ac2717c', 0, 'Removing all detail permanently'),
('ba979aaa-e75f-57d1-834d-d074521770a7', '066eae23-d32b-51c1-b26e-b82c7ac2717c', 1, 'Hiding irrelevant detail while keeping what matters'),
('2560a96f-78c4-542b-a540-b8438be757ee', '066eae23-d32b-51c1-b26e-b82c7ac2717c', 2, 'Adding more complexity'),
('8a8d3ed8-ac5d-5234-8653-420baa90d5fa', '066eae23-d32b-51c1-b26e-b82c7ac2717c', 3, 'Replacing the problem with a guess'),
('c3476aca-88bf-54af-90a1-01b9b9148f61', 'b27fec82-4883-56a4-ad22-ea1df86e3071', 0, 'Ignoring the goal'),
('afa91695-3e4f-5222-8800-c9e876b72430', 'b27fec82-4883-56a4-ad22-ea1df86e3071', 1, 'Comparing current and goal states and reducing the difference'),
('e298c01c-cf95-553c-96ac-03aba7ed084e', 'b27fec82-4883-56a4-ad22-ea1df86e3071', 2, 'Trying every possible action'),
('ab602057-1ef2-5c11-b3e2-57a7d16d7275', 'b27fec82-4883-56a4-ad22-ea1df86e3071', 3, 'Copying a previous answer'),
('59ee2030-0940-5336-a77f-c57e44608967', '977abb07-468a-5674-ab14-556c49939388', 0, 'No known goal'),
('0858fd3f-f61f-5225-886c-cdc85a6b8c15', '977abb07-468a-5674-ab14-556c49939388', 1, 'An unclear state space'),
('8c0f90e9-0140-55aa-901d-9ce115f57942', '977abb07-468a-5674-ab14-556c49939388', 2, 'Infinite possible actions'),
('a733f3d1-54f5-5c8a-8609-72e7877bd04c', '977abb07-468a-5674-ab14-556c49939388', 3, 'A clear initial state, goal and set of allowed actions'),
('1a61162e-36b9-5308-b40b-5d540452f47c', '1b6e8441-ec7c-573e-944d-ee7b225b807a', 0, 'Some element, such as the goal or constraints, is unclear'),
('4d21e43d-49ce-56e0-8c52-df42aa62cb96', '1b6e8441-ec7c-573e-944d-ee7b225b807a', 1, 'The answer is unknown but the goal is clear'),
('579df5ab-c39e-595d-861f-239b13aadb68', '1b6e8441-ec7c-573e-944d-ee7b225b807a', 2, 'There is only one solution'),
('19a83e6a-f0b1-584b-aef1-57c52c68687b', '1b6e8441-ec7c-573e-944d-ee7b225b807a', 3, 'The solution is trivial'),
('04f1c4fc-1740-5f99-9c19-962278330b4b', 'adcb7dd1-052e-561f-b1f4-7a9991c19c47', 0, 'Criticise ideas immediately'),
('a7ffd6b6-32cb-504e-9a37-ef27ca6d25b8', 'adcb7dd1-052e-561f-b1f4-7a9991c19c47', 1, 'Generate many candidate ideas without early judgement'),
('634ea52e-655c-5123-935b-8befd58e29f6', 'adcb7dd1-052e-561f-b1f4-7a9991c19c47', 2, 'Select the final idea'),
('d11944f9-7768-5902-86d0-90fcf0acea9e', 'adcb7dd1-052e-561f-b1f4-7a9991c19c47', 3, 'Document the final plan'),
('bc76c7b0-7246-5503-80a1-5c93d4c732ca', '9b17f53c-99cc-5fbe-b2be-b9ed206971e1', 0, 'A guaranteed procedure that always terminates with an answer'),
('8d1adc5c-f772-584a-a34c-3544ca12e0bb', '9b17f53c-99cc-5fbe-b2be-b9ed206971e1', 1, 'A guess based on intuition'),
('c21102d2-2df2-5642-a46d-54d09283f155', '9b17f53c-99cc-5fbe-b2be-b9ed206971e1', 2, 'An estimate without steps'),
('f5875864-9d2e-5ba6-a05a-7078ddd2186b', '9b17f53c-99cc-5fbe-b2be-b9ed206971e1', 3, 'A random walk'),
('e3cd2758-b839-5db4-b75e-b7dfacc5113a', '7b0ada7c-f85e-544e-a1b0-ec9215bf3f9d', 0, 'Random search'),
('f4305816-8c66-5f1c-aee2-4caa63983758', '7b0ada7c-f85e-544e-a1b0-ec9215bf3f9d', 1, 'Analogical reasoning'),
('a6aab824-ebda-5bcb-9b40-da24ac5a90c8', '7b0ada7c-f85e-544e-a1b0-ec9215bf3f9d', 2, 'Brute force'),
('1efc7fd5-b388-5803-8a47-54015eb2a6f0', '7b0ada7c-f85e-544e-a1b0-ec9215bf3f9d', 3, 'Backtracking'),
('1f64abce-01cb-51bf-9fe6-4982aa3b31ea', '02e68add-140b-5aad-9111-d6befa3f91c2', 0, 'All states reachable from the initial state using allowed actions'),
('1c4b4116-2a81-5889-8df7-d8a7435b01ba', '02e68add-140b-5aad-9111-d6befa3f91c2', 1, 'The final answer only'),
('09da5e31-ed74-5b94-b470-4bd74e31f834', '02e68add-140b-5aad-9111-d6befa3f91c2', 2, 'The hardware used'),
('f53f0198-6ef5-5a7f-a4a6-1ba458ace3d6', '02e68add-140b-5aad-9111-d6befa3f91c2', 3, 'The set of users'),
('e454ebd8-b901-5f3a-863f-2cb7926d3919', '2f986223-d682-58a6-b293-141ad8cdae45', 0, 'Retrospective review'),
('789e5ca5-5377-5086-9f0e-80091701f6a9', '2f986223-d682-58a6-b293-141ad8cdae45', 1, 'Assumption challenging'),
('f8b6a870-9eba-520c-8d5e-38b6f21037c5', '2f986223-d682-58a6-b293-141ad8cdae45', 2, 'Resource levelling'),
('251435dc-448a-5740-b918-5d060652b602', '2f986223-d682-58a6-b293-141ad8cdae45', 3, 'Cost estimation'),
('6d91f520-da32-5551-a32d-9e23a65a2b0c', '4421ba5a-02c9-5a19-a70e-fa664f21d725', 0, 'Understand the problem'),
('82ba4ab9-f816-5e8c-a176-8f2b6fe22bee', '4421ba5a-02c9-5a19-a70e-fa664f21d725', 1, 'Look back'),
('6308b26f-53c1-5324-b165-ac21af730a88', '4421ba5a-02c9-5a19-a70e-fa664f21d725', 2, 'Carry out the plan'),
('9b531d75-0332-5a87-bf32-ae704068dfd5', '4421ba5a-02c9-5a19-a70e-fa664f21d725', 3, 'Review the answer'),
('c5077332-98a4-50b2-b28a-55567394b715', 'b7b40a97-f626-5da7-a16e-11c56e9294b4', 0, 'Any attempt at the problem'),
('c53f401e-96ca-55dc-8565-f3e274047516', 'b7b40a97-f626-5da7-a16e-11c56e9294b4', 1, 'An answer that satisfies the problem''s requirements'),
('d0cd65a7-ba4d-5b12-a8ee-916b706606ee', 'b7b40a97-f626-5da7-a16e-11c56e9294b4', 2, 'A guess that seems reasonable'),
('b8a6221d-50c6-56ea-b8d4-64fc900ac1bd', 'b7b40a97-f626-5da7-a16e-11c56e9294b4', 3, 'A list of questions'),
('24665adb-3ecf-51f2-ad81-416122c371c0', '457d02f3-900b-54b8-81be-0e036fb619ae', 0, 'Solves subproblems independently and combines results'),
('c749aec3-e388-53a4-bca0-e759db1b905a', '457d02f3-900b-54b8-81be-0e036fb619ae', 1, 'Ignores subproblems'),
('3cd00de6-65ee-5d2f-86fd-2151cbbfaccc', '457d02f3-900b-54b8-81be-0e036fb619ae', 2, 'Repeats one step forever'),
('fc6235ee-c52f-58a5-af4d-ef74818bf499', '457d02f3-900b-54b8-81be-0e036fb619ae', 3, 'Only works for two items'),
('492635c7-bc96-50cf-bb21-2b15d0058056', '1b2bc16a-7200-5e1c-9612-fa6da86d9a74', 0, 'Ignoring evidence that contradicts the plan'),
('69b32654-4f44-5442-abf0-918efad9bbaa', '1b2bc16a-7200-5e1c-9612-fa6da86d9a74', 1, 'Openness to revising the approach when evidence changes'),
('a346abb4-5071-53eb-8afd-c1179c3cdb40', '1b2bc16a-7200-5e1c-9612-fa6da86d9a74', 2, 'Committing to the first idea'),
('de53565e-628e-54d5-bee7-1e69b47c57dd', '1b2bc16a-7200-5e1c-9612-fa6da86d9a74', 3, 'Avoiding feedback'),
('647025ff-f90a-586c-9c41-17f41aa8aa91', 'f38ffc89-2c89-57d8-9af0-70a6d918e5f7', 0, 'Deciding the best national education policy'),
('9ea9845d-37e6-54a3-930a-62c754ccbd4a', 'f38ffc89-2c89-57d8-9af0-70a6d918e5f7', 1, 'Choosing a career'),
('dbd4afd3-6864-51e0-ba42-6c88cfc5686f', 'f38ffc89-2c89-57d8-9af0-70a6d918e5f7', 2, 'Solving a quadratic equation'),
('1b746f04-aa64-56d1-9720-df19eb3ee8cc', 'f38ffc89-2c89-57d8-9af0-70a6d918e5f7', 3, 'Designing a new art form'),
('e04b9918-26a4-5e61-a2ac-3a435b62221b', '67413341-4503-54bb-af2a-80803499e609', 0, '8'),
('40cab5ae-2a32-579a-a0bc-e9a76da0b805', '67413341-4503-54bb-af2a-80803499e609', 1, '16'),
('8ee2b4fc-a685-579d-8929-a58c89a901d3', '67413341-4503-54bb-af2a-80803499e609', 2, '4'),
('26edce63-a0aa-5f4e-8888-86a2b7b17430', '67413341-4503-54bb-af2a-80803499e609', 3, '12'),
('48e8a285-0a56-5717-ae36-db6910121aca', '5846f324-66b6-5e30-b75c-0f81f837b1a0', 0, 'Trial and error'),
('f7eee851-2ed3-5890-80b5-ae253b48e210', '5846f324-66b6-5e30-b75c-0f81f837b1a0', 1, 'Repeating random routes'),
('758389b2-54c5-5f6a-8426-95aca456cee7', '5846f324-66b6-5e30-b75c-0f81f837b1a0', 2, 'An exhaustive search of all routes'),
('e0700020-04fd-523a-a5fc-a66437eba60f', '5846f324-66b6-5e30-b75c-0f81f837b1a0', 3, 'Asking a friend'),
('6d9cb3c4-51bb-52fb-ae21-4ec069076e53', '05cf52f5-3d9d-576c-8b4c-022864789b1a', 0, 'The problem is unsolvable within the current definition'),
('119ac22f-94ac-5f9b-9917-055e3e8391f7', '05cf52f5-3d9d-576c-8b4c-022864789b1a', 1, 'The team made an arithmetic error'),
('6e20abc4-2336-5556-acbb-481bd5a0a665', '05cf52f5-3d9d-576c-8b4c-022864789b1a', 2, 'The goal should be ignored'),
('a74a18a3-272a-5da0-a93c-c8dfaba7a1ed', '05cf52f5-3d9d-576c-8b4c-022864789b1a', 3, 'The actions should be removed'),
('fd750991-5de6-59a1-8798-9a6923a9c156', '66a6cb9b-f460-5477-8677-d662e62bb715', 0, '2 + 4 + 4 + 6'),
('b56bb089-f88b-5e32-8e42-e8f873934f92', '66a6cb9b-f460-5477-8677-d662e62bb715', 1, '6 + 6 + 4'),
('dd0520cc-139e-5f2e-816b-2c9a4b5d4fc5', '66a6cb9b-f460-5477-8677-d662e62bb715', 2, '4 + 4 + 4 + 4'),
('22d6834f-acb6-5f0e-a610-b8ada6eab34e', '66a6cb9b-f460-5477-8677-d662e62bb715', 3, '2 + 2 + 2 + 4 + 6'),
('19e64da0-e50f-5233-9d77-0bf7e49665b9', '31ff709e-0159-591f-9064-67b72f5b3383', 0, 'It is too slow to compute'),
('7184ebe0-30e9-50ab-b520-92236dd88703', '31ff709e-0159-591f-9064-67b72f5b3383', 1, 'It can get stuck in a local optimum'),
('fe27c775-3adc-5414-86e0-3e213299a10b', '31ff709e-0159-591f-9064-67b72f5b3383', 2, 'It never terminates'),
('b332f216-c392-52f1-b7f5-dce7d3647237', '31ff709e-0159-591f-9064-67b72f5b3383', 3, 'It uses too much memory'),
('1a46fa13-dcb8-5f69-adf5-c07cae415171', 'f815fcce-2e75-5023-8496-5b086e1080b0', 0, '6'),
('a102bb88-2489-5538-afee-bcba83a5b0e5', 'f815fcce-2e75-5023-8496-5b086e1080b0', 1, '3'),
('9f066798-fa6c-535c-9fc2-9cc1b8d82534', 'f815fcce-2e75-5023-8496-5b086e1080b0', 2, '9'),
('ba13bd5d-ac7e-51cd-8a94-3f6716302fc9', 'f815fcce-2e75-5023-8496-5b086e1080b0', 3, '27'),
('0c7b2afc-1e05-505b-836d-b74ac7fa50d9', '82376aee-dc08-5a00-a29a-1dcf4e7f557c', 0, 'Rewrite the code immediately'),
('317b10d4-065e-5ac4-ba2b-c7595d22dfe8', '82376aee-dc08-5a00-a29a-1dcf4e7f557c', 1, 'Buy more servers'),
('c9a6ce9f-f3a0-534e-9914-ab3a5b250419', '82376aee-dc08-5a00-a29a-1dcf4e7f557c', 2, 'Replace the framework'),
('c3368f10-8274-5db9-a1f2-307cb64f1da6', '82376aee-dc08-5a00-a29a-1dcf4e7f557c', 3, 'Define what ''slow'' means and measure where time is spent'),
('b9829831-9825-5749-8ab2-42f2fb687ff8', '0e28caa3-e72c-5ad5-a302-d35bd9d4d0bd', 0, 'Forward chaining from an unknown start'),
('732d3964-4567-5784-8590-66e846f98bb8', '0e28caa3-e72c-5ad5-a302-d35bd9d4d0bd', 1, 'Random guessing'),
('febf64b9-e3e0-53d1-943f-f3d4de74dee0', '0e28caa3-e72c-5ad5-a302-d35bd9d4d0bd', 2, 'Backward search from the goal'),
('0f704592-106b-50f9-982a-e3dbd6d8a28d', '0e28caa3-e72c-5ad5-a302-d35bd9d4d0bd', 3, 'Ignoring the goal'),
('6d46f560-9a36-5da1-aebc-93e5c523bae2', '0d0d3615-f0a2-58fd-b22a-5ed81b544913', 0, 'Incorrect'),
('c4beea77-6136-5e50-af0e-ec4417b45082', '0d0d3615-f0a2-58fd-b22a-5ed81b544913', 1, 'Correct but inefficient'),
('a006351e-16b5-5e3c-b272-f14838550607', '0d0d3615-f0a2-58fd-b22a-5ed81b544913', 2, 'Undefined'),
('fdb0594f-5cfb-5f2e-947d-a6901413b039', '0d0d3615-f0a2-58fd-b22a-5ed81b544913', 3, 'Randomised'),
('13c192d3-c3ab-5543-a1c5-80aabc03f6cb', '4b0c671c-2877-5291-bb25-d3d5eae90044', 0, 'It always picks the best one automatically'),
('47916df6-52aa-5d42-9844-1eabe9b4bb50', '4b0c671c-2877-5291-bb25-d3d5eae90044', 1, 'It reduces the chance of locking onto a poor first idea'),
('f1d37fa1-6799-59a3-ba52-9112dc7ef1f1', '4b0c671c-2877-5291-bb25-d3d5eae90044', 2, 'It removes the need for evaluation'),
('07721442-474b-5d67-a514-23a306d8b788', '4b0c671c-2877-5291-bb25-d3d5eae90044', 3, 'It avoids defining criteria'),
('2c0881e5-9bae-5e45-972f-f9c8a07502f5', '437a4cd1-3a07-5167-bf60-5da050793c47', 0, 'Reinventing the wheel'),
('db176f4f-4894-53e3-b2b9-3ba58e6418d2', '437a4cd1-3a07-5167-bf60-5da050793c47', 1, 'Generalising and reusing a solution pattern'),
('3714dd4f-5739-53ad-b8c1-e3e2b96f93f1', '437a4cd1-3a07-5167-bf60-5da050793c47', 2, 'Ignoring the solution'),
('ba88b475-83cf-5ad5-aff4-f9851c5820e2', '437a4cd1-3a07-5167-bf60-5da050793c47', 3, 'Random search'),
('42bf612e-b842-5401-a45a-a41f0b1a2e1d', '3d2b1c16-81de-5340-8298-c0698ea4315d', 0, '6'),
('bdab44ae-97af-59a8-9a24-76aefd7a8999', '3d2b1c16-81de-5340-8298-c0698ea4315d', 1, '4'),
('de9cd63e-74ab-5153-903b-c45a56e256e0', '3d2b1c16-81de-5340-8298-c0698ea4315d', 2, '8'),
('3a3587cb-47b6-56d8-916c-56c3a0e509a3', '3d2b1c16-81de-5340-8298-c0698ea4315d', 3, '10'),
('9ffefa00-09e1-52e1-a75d-8a8bc6b89ad2', '72183f37-de67-587a-9b59-32cf50a61de7', 0, 'Nothing; the farmer returns alone'),
('fcb3aab0-f0c0-593b-bbe1-fe83c4726135', '72183f37-de67-587a-9b59-32cf50a61de7', 1, 'The wolf'),
('9d417eb3-abd3-5ace-b8b9-8f15b14ebc77', '72183f37-de67-587a-9b59-32cf50a61de7', 2, 'The cabbage'),
('622b2935-f686-52d7-bd1a-62f863ec8afb', '72183f37-de67-587a-9b59-32cf50a61de7', 3, 'The goat'),
('1d9b21c8-60fd-5e7f-80a2-6584dd86ae9e', 'e9341567-c31e-52c7-9f80-59468aebc1fa', 0, 'About 4'),
('0b25a606-ae3e-5088-80c9-a478f522b298', 'e9341567-c31e-52c7-9f80-59468aebc1fa', 1, 'About 12'),
('72340557-414d-5644-bad5-eea57c13bd68', 'e9341567-c31e-52c7-9f80-59468aebc1fa', 2, 'About 40'),
('f362731c-c334-5d9e-8189-07a52d959d0c', 'e9341567-c31e-52c7-9f80-59468aebc1fa', 3, 'About 1000')
ON CONFLICT (id) DO UPDATE SET
  option_text = EXCLUDED.option_text;

INSERT INTO question_options (id, question_id, option_order, option_text)
VALUES
('35f22e4a-e1ee-5e8e-8bd4-f2b4bc82e4fa', 'f9f0a225-a3aa-55a7-a399-00dd9eda3cc7', 0, 'Decomposing the problem'),
('a9944862-0b40-52ef-8557-99ac053fb813', 'f9f0a225-a3aa-55a7-a399-00dd9eda3cc7', 1, 'Generalising beyond the sample too quickly'),
('faf9cac8-ed37-5f31-a601-7f5c8d88d053', 'f9f0a225-a3aa-55a7-a399-00dd9eda3cc7', 2, 'Documenting the assumptions'),
('42dd457d-3cd3-5805-abdc-cad518787bb4', 'f9f0a225-a3aa-55a7-a399-00dd9eda3cc7', 3, 'Measuring performance'),
('9b0b386f-99d3-5326-9ee0-55b75f90fea6', '7182838e-0756-5141-b129-f14cc05ef2d8', 0, 'The solver is part of the system being reasoned about'),
('be800a75-cfa7-534e-9ff8-c7f2d3c384ac', '7182838e-0756-5141-b129-f14cc05ef2d8', 1, 'The problem has no states'),
('4ffa7d15-972f-5eba-85fa-513f864eee7f', '7182838e-0756-5141-b129-f14cc05ef2d8', 2, 'The answer is random'),
('f8adaf55-adfe-5ae4-ae7d-78b6caf5c1de', '7182838e-0756-5141-b129-f14cc05ef2d8', 3, 'The constraints are irrelevant'),
('b81e893e-6a67-5b3a-8f8e-e842e01bb986', '47798955-1cdc-5f94-850a-efe7a229e850', 0, 'Print the value 0'),
('aea80c46-e820-5380-9b15-dd21b2ed1af5', '47798955-1cdc-5f94-850a-efe7a229e850', 1, 'Initialise the variable sum to zero'),
('0a6ef0b1-c374-5890-af41-2d3bf3141a6d', '47798955-1cdc-5f94-850a-efe7a229e850', 2, 'Compare sum with zero'),
('44365163-d7a7-5a1c-ae91-4040fc53ef6d', '47798955-1cdc-5f94-850a-efe7a229e850', 3, 'Delete the variable sum'),
('484f93bd-6b04-54ef-8946-d347bd9e147f', '7ac5be44-ee4b-5de8-a764-981c7dd7f420', 0, 'for i from 1 to 5'),
('0bb9e9ac-6aea-59c0-bbe0-4515f398408a', '7ac5be44-ee4b-5de8-a764-981c7dd7f420', 1, 'while true'),
('ae47c838-6d6e-5f1f-94e8-d0d2db2f98f3', '7ac5be44-ee4b-5de8-a764-981c7dd7f420', 2, 'if i = 5'),
('9236509e-6b7c-535f-87d5-b8db06fc16e1', '7ac5be44-ee4b-5de8-a764-981c7dd7f420', 3, 'switch i'),
('63608ac9-2db6-531e-8d83-0ad22ae61480', '0106c171-48a7-56ff-b4c8-4402e451a079', 0, 'The loop continues while i is less than n'),
('c96f0f36-f23b-5c84-9022-65ac555c710b', '0106c171-48a7-56ff-b4c8-4402e451a079', 1, 'The loop runs exactly n times regardless'),
('6c5c4f95-ad89-5f89-adbd-e3a1f4278082', '0106c171-48a7-56ff-b4c8-4402e451a079', 2, 'The loop stops immediately'),
('3b40e6e2-bcb8-5646-9a86-b8918d12a9a5', '0106c171-48a7-56ff-b4c8-4402e451a079', 3, 'The loop doubles i'),
('b7ac2558-b576-520d-81bc-6a8366a908a4', 'a062e8e9-9b5b-550c-be25-6662703e98bb', 0, 'for loop'),
('8ea0d90d-bfce-57f2-b613-392b77eac872', 'a062e8e9-9b5b-550c-be25-6662703e98bb', 1, 'while loop'),
('1ebb7183-fb48-5259-a5d5-4eaede66fb66', 'a062e8e9-9b5b-550c-be25-6662703e98bb', 2, 'if-else statement'),
('09f09af7-28c9-55bb-900b-621684bcf62a', 'a062e8e9-9b5b-550c-be25-6662703e98bb', 3, 'assignment statement'),
('4881c3f2-9a16-57a1-a89f-e42086237000', 'f53445d0-c950-53d0-aea8-4a64f44db0af', 0, 'Using the wrong data type'),
('b58b77cb-39b7-5dd1-a402-2ad059c4f999', 'f53445d0-c950-53d0-aea8-4a64f44db0af', 1, 'A loop or index that runs one step too many or too few'),
('c1d482f9-6bd5-5661-9920-bdce9580285a', 'f53445d0-c950-53d0-aea8-4a64f44db0af', 2, 'A syntax error in a string'),
('a4c815cc-0314-567a-8b67-99dc0b225cae', 'f53445d0-c950-53d0-aea8-4a64f44db0af', 3, 'Missing a semicolon'),
('61104045-681f-5024-85be-feb14fedadd9', 'c48c6a8b-2914-5c67-bfaa-97cddfc3bd36', 0, '4'),
('a9c53837-e316-5ca3-9a30-69052674ddb7', 'c48c6a8b-2914-5c67-bfaa-97cddfc3bd36', 1, '10'),
('6872d8b4-f09d-556a-9fef-e86f7e29166c', 'c48c6a8b-2914-5c67-bfaa-97cddfc3bd36', 2, '8'),
('a9db2c9e-06a2-51de-b898-f5e7d18d523a', 'c48c6a8b-2914-5c67-bfaa-97cddfc3bd36', 3, '16'),
('4bf93dc2-1323-5009-99da-d46619fa34ea', '175cd7c0-c600-561f-bd13-24784278ba25', 0, '3'),
('7420de89-0fe1-5d41-915b-60cc4bd3afcc', '175cd7c0-c600-561f-bd13-24784278ba25', 1, '4'),
('4a645536-2d46-598e-9548-7ca62cf043cf', '175cd7c0-c600-561f-bd13-24784278ba25', 2, '2'),
('70541193-6136-57ee-9532-0361f8cc350b', '175cd7c0-c600-561f-bd13-24784278ba25', 3, 'Infinite'),
('d1662cbb-4f89-5222-a31b-a0a01034fb1c', '51554c25-cde2-5fd9-96d7-d02f99246c52', 0, '4'),
('47bb9763-1316-58c8-8c77-7e5813f3cf73', '51554c25-cde2-5fd9-96d7-d02f99246c52', 1, '6'),
('a5d1e3b7-82ef-5ca7-8f92-cb7b1c3b1390', '51554c25-cde2-5fd9-96d7-d02f99246c52', 2, '9'),
('a6712c62-93ef-5cc5-97bf-32f28d82c344', '51554c25-cde2-5fd9-96d7-d02f99246c52', 3, 'Unable to determine without a fourth number'),
('8023b163-dabe-5914-b535-c65b7edaa236', '0dddf8fc-d3b1-5e81-8f53-40f52cf8839b', 0, '6'),
('95e8fa4c-3910-570c-b6d7-4b65a256408b', '0dddf8fc-d3b1-5e81-8f53-40f52cf8839b', 1, '9'),
('612f9873-32b2-58c8-93cb-aa6f4574c26e', '0dddf8fc-d3b1-5e81-8f53-40f52cf8839b', 2, '12'),
('55a59da2-5f4f-5169-83d5-bccaa246af00', '0dddf8fc-d3b1-5e81-8f53-40f52cf8839b', 3, '25'),
('aab35e2b-0488-59aa-9dfa-b283077135a0', '9f104285-9b4e-53c5-a5b8-87dd95e39fd0', 0, 'Prints a value to the screen'),
('845d2998-5867-5d86-b7e3-c978da8272b1', '9f104285-9b4e-53c5-a5b8-87dd95e39fd0', 1, 'Exits the function and sends control back to the caller'),
('e36767d7-c410-5539-bbe3-0cb5b742fd4a', '9f104285-9b4e-53c5-a5b8-87dd95e39fd0', 2, 'Restarts the function from the beginning'),
('8c6f1933-2a8e-5d85-9363-b597f0f64789', '9f104285-9b4e-53c5-a5b8-87dd95e39fd0', 3, 'Declares a new variable'),
('c1d520e1-a9ee-5df2-ba48-b2bb742231a9', '61ea1fba-d13c-53e2-9e56-2014c446e9e2', 0, 'The position of an element in the array'),
('5efda128-f84f-5617-a54c-570b294bf857', '61ea1fba-d13c-53e2-9e56-2014c446e9e2', 1, 'The data type of the array'),
('792bc506-be34-5159-ad15-94699d102618', '61ea1fba-d13c-53e2-9e56-2014c446e9e2', 2, 'The name of the array'),
('10992b66-cf09-59ed-a186-47f2f39e510e', '61ea1fba-d13c-53e2-9e56-2014c446e9e2', 3, 'The memory address of the program'),
('e12e2ad3-700a-5248-bdd4-0e972b97fe1f', 'e161592a-82c5-5920-842b-b14eae83407f', 0, '3'),
('bcad1a02-180c-5761-96b0-f03e6aff3aec', 'e161592a-82c5-5920-842b-b14eae83407f', 1, '2'),
('7089c575-2efa-5679-ae0f-14664eb18dbe', 'e161592a-82c5-5920-842b-b14eae83407f', 2, '3.4'),
('9a0bdcb8-d258-516b-b361-d0e1d0d80dd1', 'e161592a-82c5-5920-842b-b14eae83407f', 3, '12'),
('f846989e-3db3-5519-a027-0f2ca6dc64d5', '4302b84f-8a1a-51b7-a1ee-107f5c113fdc', 0, 'A fixed value that cannot change'),
('5e29c26a-0323-5b7c-b01b-9f83e6974c35', '4302b84f-8a1a-51b7-a1ee-107f5c113fdc', 1, 'A named storage location whose value can change'),
('eeadd8ce-3fc6-5ce6-adb0-91f9606f2f43', '4302b84f-8a1a-51b7-a1ee-107f5c113fdc', 2, 'A type of loop'),
('528f3bb9-4d9d-53a1-8c5c-bdef52e6f065', '4302b84f-8a1a-51b7-a1ee-107f5c113fdc', 3, 'A comment in the code'),
('5f0f7efe-935e-5b56-a6b8-e453e1afbc7a', '4f454b98-9203-5e90-bf0a-35fc460281b4', 0, 'The program runs but gives wrong output'),
('e059ed37-7ab9-5a41-a857-d638135b3dbf', '4f454b98-9203-5e90-bf0a-35fc460281b4', 1, 'The code violates the grammar rules of the language'),
('2a34d544-c286-5cee-9725-b75fa72440af', '4f454b98-9203-5e90-bf0a-35fc460281b4', 2, 'The program runs out of memory'),
('6f0e0d0f-70a9-5eb5-a3db-77c91c1ea888', '4f454b98-9203-5e90-bf0a-35fc460281b4', 3, 'The user enters invalid input'),
('f7135669-c705-591c-9b3a-3b325a899c34', '99022be6-a14f-5883-8fb5-5f1884cd0328', 0, 'The code does not compile'),
('703ad96a-c965-55d9-aa65-15d3b2407444', '99022be6-a14f-5883-8fb5-5f1884cd0328', 1, 'The program crashes at runtime'),
('0a84824e-3717-5902-a82e-a8c68c5db821', '99022be6-a14f-5883-8fb5-5f1884cd0328', 2, 'The program runs but produces incorrect results'),
('88657fea-06c3-589a-906b-70fc001c2ac0', '99022be6-a14f-5883-8fb5-5f1884cd0328', 3, 'The program is too slow'),
('bb3221c2-d0bc-5fd1-9ca2-7a063193561c', '6d019499-e50a-5de1-8396-347eea492896', 0, 'Writing new features'),
('c2ad80fa-b380-5a98-ba28-2ff3cad4e587', '6d019499-e50a-5de1-8396-347eea492896', 1, 'Finding and fixing defects in a program'),
('e4904b2f-c7ad-5896-8540-23ff68266599', '6d019499-e50a-5de1-8396-347eea492896', 2, 'Compiling the code'),
('cb25546c-ddee-5c04-a803-b9d6977329d2', '6d019499-e50a-5de1-8396-347eea492896', 3, 'Documenting the code'),
('a7c20858-caf6-58a1-8709-274eb79b75ff', '2d58d67b-4a70-57a2-8440-19c36c1450f1', 0, '5'),
('ef20b30f-5f07-510d-9037-3f3fda3dd9ab', '2d58d67b-4a70-57a2-8440-19c36c1450f1', 1, '6'),
('d1dc2af9-551f-53ed-83ce-08d3d8c9b0b3', '2d58d67b-4a70-57a2-8440-19c36c1450f1', 2, '9'),
('fb9bcb16-ef38-56df-822b-dacf37af87a3', '2d58d67b-4a70-57a2-8440-19c36c1450f1', 3, '3'),
('c4d13ca3-6cc9-5785-bb12-4858f0f9bf2d', '2ff27db7-96ed-5ea6-806f-68e68622e5b8', 0, '10'),
('6f043c99-39ed-573d-9b52-07a2f16a1767', '2ff27db7-96ed-5ea6-806f-68e68622e5b8', 1, '11'),
('2e415a54-5856-5a9b-a21a-c6d7713f061c', '2ff27db7-96ed-5ea6-806f-68e68622e5b8', 2, '9'),
('190c8d5a-2050-5021-ac55-0a96cff310f8', '2ff27db7-96ed-5ea6-806f-68e68622e5b8', 3, '5'),
('4684d0af-f85d-52d9-b848-6bb5b2adde7d', '268929d1-0536-53b1-b051-767b7f340ea1', 0, '[1, 3, 1, 4, 5]'),
('2d48061f-d854-595c-a5b3-0f9d38cebe1e', '268929d1-0536-53b1-b051-767b7f340ea1', 1, '[1, 1, 3, 4, 5]'),
('7343a4dc-ea6f-541c-a1a7-d09f7cca69a7', '268929d1-0536-53b1-b051-767b7f340ea1', 2, '[3, 1, 4, 5, 1]'),
('1a822710-3d07-5968-8b02-35a2251021f1', '268929d1-0536-53b1-b051-767b7f340ea1', 3, '[1, 3, 4, 1, 5]'),
('d71db451-fe8a-560f-a0c8-7069788cb034', 'b52d4cec-5364-5132-9d53-d4fa856f5f2e', 0, 'An index'),
('40aaecdf-6979-5853-9bec-e1726fd9f581', 'b52d4cec-5364-5132-9d53-d4fa856f5f2e', 1, 'A counter'),
('fefc2e9a-685c-5e87-a793-ab0c2ceaa8d0', 'b52d4cec-5364-5132-9d53-d4fa856f5f2e', 2, 'A sentinel value'),
('78e3d7f3-8f64-5a11-8190-fc3266ccaa29', 'b52d4cec-5364-5132-9d53-d4fa856f5f2e', 3, 'A flag'),
('46d05747-c63a-5483-91fb-71106b868b6b', 'f0933aeb-8871-55be-85c7-cd58e0552b0f', 0, '4'),
('aa112005-8492-5e7f-a555-2d71bf1bce4f', 'f0933aeb-8871-55be-85c7-cd58e0552b0f', 1, '8'),
('2ffd7275-6510-585c-a2e8-c2d7cda56c08', 'f0933aeb-8871-55be-85c7-cd58e0552b0f', 2, '10'),
('280662db-115f-590c-a1f6-5630fdc5f848', 'f0933aeb-8871-55be-85c7-cd58e0552b0f', 3, '16'),
('0fa1cdf9-f6b7-523f-b6d5-c1468aa6f10b', 'a7cc6b52-af60-5ef4-adc9-23c3ea8d2d44', 0, '7'),
('072376ca-9af0-59af-9638-83af2e3952f1', 'a7cc6b52-af60-5ef4-adc9-23c3ea8d2d44', 1, '10'),
('8e623e42-8ce2-519e-b2ce-bc82eff1ca4d', 'a7cc6b52-af60-5ef4-adc9-23c3ea8d2d44', 2, '4'),
('4c201515-96e3-5499-8949-c50271f46b2d', 'a7cc6b52-af60-5ef4-adc9-23c3ea8d2d44', 3, '11'),
('ce8caa7d-6832-552f-a90d-832d2a3e2196', '03c93fc2-948b-580c-8add-0704987f7d50', 0, 'A planned feature'),
('121cbe85-361c-5cfb-b983-9bc3fb5dec43', '03c93fc2-948b-580c-8add-0704987f7d50', 1, 'A defect that causes incorrect or unexpected behaviour'),
('a9f751e8-2666-5e63-8ee0-42f423233f06', '03c93fc2-948b-580c-8add-0704987f7d50', 2, 'A test case'),
('fd2b3a3b-81f1-5b8a-8235-9e1a66806df8', '03c93fc2-948b-580c-8add-0704987f7d50', 3, 'A design pattern'),
('0b3c1ff1-5a9b-5f7b-a338-f6dd51d3a2aa', '0296d6a6-f105-519c-9a4b-a99ce750307e', 0, 'Logic error'),
('4ee5b7fc-290f-5986-9368-6246ac7d8f92', '0296d6a6-f105-519c-9a4b-a99ce750307e', 1, 'Runtime error'),
('660da186-d1f5-5693-befa-ef79ebf77c88', '0296d6a6-f105-519c-9a4b-a99ce750307e', 2, 'Syntax error'),
('d9ec3f33-6970-5f9e-bc18-90f9657b1de6', '0296d6a6-f105-519c-9a4b-a99ce750307e', 3, 'Performance error'),
('241961e9-e2da-52c1-9b4f-069daadd5acb', '4ad8c92c-97ea-5a1f-bea9-e874caa8a01e', 0, 'Prevents compilation'),
('99564552-264c-5a1d-8101-b085eda8e2e6', '4ad8c92c-97ea-5a1f-bea9-e874caa8a01e', 1, 'Occurs while the program is executing'),
('6d12960d-b6a6-5201-9150-09bdddd206e2', '4ad8c92c-97ea-5a1f-bea9-e874caa8a01e', 2, 'Is caught by the compiler'),
('3c2820ff-6fd6-5b37-b66b-a808f01645e5', '4ad8c92c-97ea-5a1f-bea9-e874caa8a01e', 3, 'Only affects performance'),
('9a221a25-a8f6-5451-86ba-dbe890634879', 'b346f3e4-863e-5591-99ba-5e0575be69db', 0, 'Stop execution at a chosen line for inspection'),
('cd4fcea9-1865-59b3-8ff7-8437acbb26af', 'b346f3e4-863e-5591-99ba-5e0575be69db', 1, 'Delete a line of code'),
('916f2008-6330-59ec-80af-693bc0e565a4', 'b346f3e4-863e-5591-99ba-5e0575be69db', 2, 'Add a comment'),
('af2ae238-5d79-530d-8c11-55d2cd5456eb', 'b346f3e4-863e-5591-99ba-5e0575be69db', 3, 'Optimise a loop'),
('6a3fd73f-d298-55a2-8add-faa15562c778', '59f3db65-d185-5515-9d04-9b8f237cf7d1', 0, 'The sequence of function calls leading to an error'),
('697c8ae3-cda4-5fc6-bcde-a553f3274a29', '59f3db65-d185-5515-9d04-9b8f237cf7d1', 1, 'The memory usage of the program'),
('a6374ef6-fbad-5ee1-b98a-f6b0828c450d', '59f3db65-d185-5515-9d04-9b8f237cf7d1', 2, 'The source code of the program'),
('68e5b41a-c8a5-5fbe-96dc-5808f982d504', '59f3db65-d185-5515-9d04-9b8f237cf7d1', 3, 'The user interface layout'),
('fc9f02e2-cf88-5da0-940c-91349d75228e', '43fd7093-e3aa-55c0-80e6-e4ddc0934141', 0, 'Rubber duck debugging'),
('e4c16efa-48ec-5189-a8e3-ae9cac951720', '43fd7093-e3aa-55c0-80e6-e4ddc0934141', 1, 'Print debugging'),
('a89a44b8-1403-55ad-88a4-31a88ab33e3c', '43fd7093-e3aa-55c0-80e6-e4ddc0934141', 2, 'Static analysis'),
('ad16a654-6861-5a21-a6fd-9c3a4a38aab5', '43fd7093-e3aa-55c0-80e6-e4ddc0934141', 3, 'Unit testing'),
('fa48149d-d0ee-59a9-af26-f0b68e898104', '51e0943d-f2f4-5c3b-92f8-43aa52ff91de', 0, 'Only input data'),
('5194ccc5-f509-56c7-a813-e00016edf66b', '51e0943d-f2f4-5c3b-92f8-43aa52ff91de', 1, 'Input, the action taken and the expected output'),
('10336251-d464-53f9-86bb-cadcd3ac5b0b', '51e0943d-f2f4-5c3b-92f8-43aa52ff91de', 2, 'Only the expected output'),
('2672675e-f695-5417-83f0-4d269b101626', '51e0943d-f2f4-5c3b-92f8-43aa52ff91de', 3, 'Only a screenshot'),
('501761ed-82fb-5dbf-b89f-c427f320a2b4', 'ff489721-0378-5ecd-aa53-6bd960bea819', 0, 'Has never been seen before'),
('15047fe2-afcc-56aa-a5fb-e421fe7cc86c', 'ff489721-0378-5ecd-aa53-6bd960bea819', 1, 'Breaks a feature that used to work'),
('68e00661-f6ce-5f1d-a247-bf2113b219a0', 'ff489721-0378-5ecd-aa53-6bd960bea819', 2, 'Only affects new users'),
('a57dea08-96ef-5081-a3be-d71bbbc2b9a7', 'ff489721-0378-5ecd-aa53-6bd960bea819', 3, 'Appears only in production'),
('f2d6eb0c-939a-5279-8ddb-a6d340d835d6', '4a7d5c02-9007-559e-890a-aac1cf11b048', 0, 'A normal return value'),
('d08a2791-06da-5a80-b608-5c04bf5e9255', '4a7d5c02-9007-559e-890a-aac1cf11b048', 1, 'An abnormal event that interrupts normal flow'),
('e20809d7-5419-580d-a17f-d32266720713', '4a7d5c02-9007-559e-890a-aac1cf11b048', 2, 'A comment'),
('6f297d13-7d67-55dc-930c-81807cc36d56', '4a7d5c02-9007-559e-890a-aac1cf11b048', 3, 'A test result'),
('824167b2-ac46-5eb1-995f-c8c62ef48df6', 'c3f92991-bf56-5a9a-b3e3-2f3864bfdd29', 0, 'Compile the program faster'),
('96e7662d-b5bf-58bc-bdcc-996a2ad545fe', 'c3f92991-bf56-5a9a-b3e3-2f3864bfdd29', 1, 'Handle exceptions raised in the try block'),
('7f6e5e25-bc98-54cf-8f1a-e37730c13022', 'c3f92991-bf56-5a9a-b3e3-2f3864bfdd29', 2, 'Compare two values'),
('31fa229e-9ae5-5930-8e3a-8c564c369db1', 'c3f92991-bf56-5a9a-b3e3-2f3864bfdd29', 3, 'Declare global variables'),
('e03d026e-f26e-5efe-9f77-215b1e702efa', 'e725a7e4-cdd0-5577-a227-73ae462bb2a1', 0, 'A condition the programmer believes must always be true'),
('ca049a06-57c8-5c64-b183-3831585399e9', 'e725a7e4-cdd0-5577-a227-73ae462bb2a1', 1, 'A user preference'),
('0ae2ca19-a6ac-5218-8190-ea251d85c7c7', 'e725a7e4-cdd0-5577-a227-73ae462bb2a1', 2, 'A performance target'),
('93c1b5f2-d2d1-5bfc-a055-80a1d3feb0cd', 'e725a7e4-cdd0-5577-a227-73ae462bb2a1', 3, 'A UI layout'),
('ff1a3a3d-1f07-5612-a6c2-49fc5a80764a', '983df342-83b2-5f84-a0b4-17ac952baf4a', 0, 'DEBUG'),
('aa03f905-597e-5d50-9b9e-e5127518ea82', '983df342-83b2-5f84-a0b4-17ac952baf4a', 1, 'INFO'),
('fcd76cc5-37bb-554b-81ba-f7f8c882eec9', '983df342-83b2-5f84-a0b4-17ac952baf4a', 2, 'WARNING'),
('b61e4551-8951-5f4a-96e7-653ad20bc3b6', '983df342-83b2-5f84-a0b4-17ac952baf4a', 3, 'ERROR'),
('53a29fd7-b29c-53ee-8217-b7e220729d95', '3d2c7070-12da-5121-9504-93fb9a189d86', 0, 'A loop or index stops one step too early or too late'),
('0877a990-0886-5075-a843-0c65dc86dd93', '3d2c7070-12da-5121-9504-93fb9a189d86', 1, 'A number is typed incorrectly'),
('83a8d91e-69b1-502e-8f03-b8255fbe468e', '3d2c7070-12da-5121-9504-93fb9a189d86', 2, 'A variable is undefined'),
('50c45210-624d-547c-976d-a2e86a0652e2', '3d2c7070-12da-5121-9504-93fb9a189d86', 3, 'A function is missing a return'),
('080245c5-9d1f-5478-b1f2-fb48c194fe93', '1c4abe2d-2992-5514-94ab-77e2fb4ae8ab', 0, 'The program tries to use an object that is null'),
('79346237-0f82-54e4-92e3-aefddec6388e', '1c4abe2d-2992-5514-94ab-77e2fb4ae8ab', 1, 'A string is empty'),
('9f7b8083-c0de-5a10-b25e-ede6857a0a83', '1c4abe2d-2992-5514-94ab-77e2fb4ae8ab', 2, 'A number is negative'),
('ab04d7fd-cc25-53f8-af0f-b11f493fc054', '1c4abe2d-2992-5514-94ab-77e2fb4ae8ab', 3, 'A file is opened'),
('6c8c35ca-db12-55f1-9368-f8acd8a4cfe8', '70f63844-b62b-503e-8c2d-1625851248c9', 0, 'The loop body is empty'),
('0a5fa8f2-ca07-5c39-bc4f-a0e21cf477ca', '70f63844-b62b-503e-8c2d-1625851248c9', 1, 'The loop condition never becomes false'),
('4c889b60-d7a8-5c2c-b646-dd41c08838f6', '70f63844-b62b-503e-8c2d-1625851248c9', 2, 'The loop counter increments'),
('29b6d8f7-5d5e-5642-b75c-97f3c0bd0fbf', '70f63844-b62b-503e-8c2d-1625851248c9', 3, 'The loop prints too much'),
('9d10f4cc-dc26-5951-a517-6eeb3e09885b', 'dc6b4b1d-8c91-5dfc-8a1b-76bf470db288', 0, 'The disk is full'),
('7f56bf39-b9ff-579f-9727-aba4d2922c74', 'dc6b4b1d-8c91-5dfc-8a1b-76bf470db288', 1, 'Allocated memory is not freed and accumulates'),
('a4c4fd06-18f0-5793-8c56-08118737dfad', 'dc6b4b1d-8c91-5dfc-8a1b-76bf470db288', 2, 'Memory is freed twice'),
('3be8aa1e-0e4a-5054-9b57-67844e28b247', 'dc6b4b1d-8c91-5dfc-8a1b-76bf470db288', 3, 'The program uses no memory'),
('c5762444-0b30-5a85-bd1b-1be7008da8c0', '3b574f13-f73d-5d22-845f-a1291d99caed', 0, 'Test the entire system end-to-end'),
('cdf279e0-2651-583e-ba7c-951c55fb220d', '3b574f13-f73d-5d22-845f-a1291d99caed', 1, 'Test one small unit of code in isolation'),
('6fd00665-ea7b-55ad-ad00-9c4b7a9031b7', '3b574f13-f73d-5d22-845f-a1291d99caed', 2, 'Replace manual testing entirely'),
('b3dd0fd1-e5be-5480-a671-1f5f319bb303', '3b574f13-f73d-5d22-845f-a1291d99caed', 3, 'Test only performance'),
('c5b58ce3-657f-54f5-8302-cb3b02fdd767', '975a1bdc-35d7-5b27-bc97-ce0f9958590d', 0, 'Writing a formal report'),
('8dd16949-c803-5354-a353-1637eae15cfc', '975a1bdc-35d7-5b27-bc97-ce0f9958590d', 1, 'Explaining the code aloud to find the problem'),
('7f7769e5-35aa-5b65-acd7-d68f3e77d13c', '975a1bdc-35d7-5b27-bc97-ce0f9958590d', 2, 'Renting hardware'),
('8bb81f7c-380b-50a3-bf1a-4df3509c50d1', '975a1bdc-35d7-5b27-bc97-ce0f9958590d', 3, 'Ignoring the bug'),
('ab900ddb-dcfa-5795-a822-c0918be35ebb', 'd7f4c2b5-6fa9-590e-931b-8f3410c1b883', 0, 'Delete the project'),
('efd88b3e-5e5f-5fab-baf5-2f771d119579', 'd7f4c2b5-6fa9-590e-931b-8f3410c1b883', 1, 'Bisect commits with version control'),
('0dc15c30-b12e-5478-9e8e-17b6d62dfd72', 'd7f4c2b5-6fa9-590e-931b-8f3410c1b883', 2, 'Ask users'),
('fc689323-69aa-579d-bec8-905403903a67', 'd7f4c2b5-6fa9-590e-931b-8f3410c1b883', 3, 'Reinstall the OS'),
('2ec9875b-4201-5fca-85c0-12451f1b7bbb', 'e18819e5-f3ca-5256-b801-de305e373cdb', 0, 'Runtime behaviour only'),
('66dd49a6-c508-5a07-9042-6afa4c5b6dae', 'e18819e5-f3ca-5256-b801-de305e373cdb', 1, 'Code without executing it'),
('5d01bca7-4860-5ae1-87a6-6bd5e210a863', 'e18819e5-f3ca-5256-b801-de305e373cdb', 2, 'Only database queries'),
('3c611506-df5a-5648-a912-93656389c1f1', 'e18819e5-f3ca-5256-b801-de305e373cdb', 3, 'User behaviour'),
('4823af13-ca5c-58fd-aa67-87d66b69d5e2', 'b6017412-b4ed-5585-a319-5376f47f007b', 0, 'Off-by-one: the loop reads one element beyond the array'),
('7fe377c6-a42c-5ad9-af6f-6f1db9f593b0', 'b6017412-b4ed-5585-a319-5376f47f007b', 1, 'Type mismatch'),
('0224df41-7d24-5acc-a773-aa8b713312aa', 'b6017412-b4ed-5585-a319-5376f47f007b', 2, 'Missing return'),
('e1bd1830-6245-5f49-8754-ab2b0d50b005', 'b6017412-b4ed-5585-a319-5376f47f007b', 3, 'Concurrency bug'),
('272e1787-1cf8-5ae1-a8e8-69c89bb45aaa', '574c55d7-49d1-5aa1-a432-e42f6396d919', 0, 'Out-of-memory error'),
('b75b3106-39f7-5be9-9e92-db1203704c44', '574c55d7-49d1-5aa1-a432-e42f6396d919', 1, 'Scope error: the variable is not visible'),
('d79f31d7-69db-5bb0-96d5-a40e872a8109', '574c55d7-49d1-5aa1-a432-e42f6396d919', 2, 'File-not-found error'),
('bfb93b2e-3ec1-5191-87e1-6727919b9fa8', '574c55d7-49d1-5aa1-a432-e42f6396d919', 3, 'Syntax error in the declaration'),
('df00c2cc-9da4-5011-b21b-70808c3167c3', '497ca16a-c203-5819-8539-c88fb129e12b', 0, 'Syntax error'),
('586b9bea-3c82-51c5-8243-aa8c154e8fdd', '497ca16a-c203-5819-8539-c88fb129e12b', 1, 'Type mismatch'),
('091ea680-8d7a-578a-ba74-3fe864b6d50c', '497ca16a-c203-5819-8539-c88fb129e12b', 2, 'Logic error only'),
('1a1dcad0-6f11-58ae-ad60-de6700a4f234', '497ca16a-c203-5819-8539-c88fb129e12b', 3, 'Performance regression'),
('6d79e4e7-2f6b-5c18-b294-4ff15e2c4ed8', 'd3522f50-5cff-5538-a061-b699bb5773f6', 0, 'Returns the last element'),
('d24356a6-e63f-5f8b-a6d1-b0d6cff911f7', 'd3522f50-5cff-5538-a061-b699bb5773f6', 1, 'Returns 0'),
('fff7b1c1-8b47-56b4-b30b-c7d5658ddaf9', 'd3522f50-5cff-5538-a061-b699bb5773f6', 2, 'Out-of-bounds access, often a crash or garbage value'),
('5c81b519-87a5-5472-9b98-43cc55723282', 'd3522f50-5cff-5538-a061-b699bb5773f6', 3, 'Returns the first element'),
('44b27c77-5202-549c-ae36-5acc35fe9cb9', 'd6f999c2-3343-590b-983f-65816f2de90c', 0, 'Compile error'),
('26b0c382-57cb-5650-86f6-c8e0fb4e554d', 'd6f999c2-3343-590b-983f-65816f2de90c', 1, 'Division by zero at runtime'),
('c9a5152f-a215-5c6e-b8ba-4d5467cf8349', 'd6f999c2-3343-590b-983f-65816f2de90c', 2, 'Off-by-one'),
('b330b9e4-621a-56ce-bf5c-bd45f824ed09', 'd6f999c2-3343-590b-983f-65816f2de90c', 3, 'Memory leak'),
('21871aa1-ce94-5405-b717-6c44f34543a6', '6423ab52-64eb-5ba5-b512-4f43fe327a5d', 0, 'Compiles and behaves correctly'),
('cc143bd1-cc2b-594c-8509-b44cef919fb7', '6423ab52-64eb-5ba5-b512-4f43fe327a5d', 1, 'Undefined behaviour or compile error depending on language'),
('072e0b24-59dc-59a6-803d-392c99d1c2af', '6423ab52-64eb-5ba5-b512-4f43fe327a5d', 2, 'Only affects performance'),
('581d5a3a-e129-57f2-95e1-6232f3c987c1', '6423ab52-64eb-5ba5-b512-4f43fe327a5d', 3, 'Nothing visible'),
('935d429d-860a-5f45-81ac-c56601b191c3', '6e9f3b90-d876-5afd-b7a5-dd8d5134cb6b', 0, 'Assignment instead of comparison'),
('f8a41d8a-3104-5b74-91a0-418fd3420799', '6e9f3b90-d876-5afd-b7a5-dd8d5134cb6b', 1, 'Infinite loop'),
('bff239f9-426e-527d-86af-b3d85046c07d', '6e9f3b90-d876-5afd-b7a5-dd8d5134cb6b', 2, 'Memory leak'),
('4bf6a888-364e-53ee-9f4b-8cda29c5b25f', '6e9f3b90-d876-5afd-b7a5-dd8d5134cb6b', 3, 'Missing return'),
('19d55c55-28e8-51ff-8a2c-e866564c9fff', '2b0ef6c8-ea80-556c-bee0-b94bef024fe9', 0, 'A syntax error'),
('cccfa091-812c-544c-81d7-312e339c5a37', '2b0ef6c8-ea80-556c-bee0-b94bef024fe9', 1, 'Skipping elements'),
('949d26c9-e508-5973-a8f2-6172cd9f4e1f', '2b0ef6c8-ea80-556c-bee0-b94bef024fe9', 2, 'A concurrency bug'),
('babc10a9-e00e-5c2e-9eed-ae3b8532abf0', '2b0ef6c8-ea80-556c-bee0-b94bef024fe9', 3, 'Faster execution'),
('6b0acbc0-4c27-5400-a937-c857e42382f6', '5cacc5df-c53f-5483-920a-2109e39cc487', 0, 'A silent no-op'),
('4243081a-35b4-5143-ae8d-3c948f2121d3', '5cacc5df-c53f-5483-920a-2109e39cc487', 1, 'An uncaught exception'),
('d9a3d34c-20a3-5e22-9691-28f1500db33e', '5cacc5df-c53f-5483-920a-2109e39cc487', 2, 'A syntax error'),
('247f62d4-150b-52e8-8af0-7516129b11b9', '5cacc5df-c53f-5483-920a-2109e39cc487', 3, 'A logic bug only'),
('82bb03b4-9865-5f3f-b298-bd71f8661648', '6799582c-4ae9-5883-8be5-ccfe67217a5f', 0, 'C has no return'),
('2c19a488-8815-5b83-a8d8-eb6f382bb3ac', '6799582c-4ae9-5883-8be5-ccfe67217a5f', 1, 'The error occurred in C, reached through A→B→C'),
('b5ffaa43-f4e3-565c-986d-2b17724627d8', '6799582c-4ae9-5883-8be5-ccfe67217a5f', 2, 'A is the root cause'),
('a046faef-05f7-52b8-889f-c705f5e586c3', '6799582c-4ae9-5883-8be5-ccfe67217a5f', 3, 'B is irrelevant'),
('e4e1bd58-be86-5caa-99fc-b7b363230160', 'cf5b2338-c7e4-5dbf-8a36-6611fde093dc', 0, 'Syntax error'),
('de989d84-e78e-5ded-951b-2280d89ad513', 'cf5b2338-c7e4-5dbf-8a36-6611fde093dc', 1, 'Binary floating-point precision'),
('9f89d04f-097c-521e-8463-a587c666b2a9', 'cf5b2338-c7e4-5dbf-8a36-6611fde093dc', 2, 'Division by zero'),
('4fe2eeb9-4de0-5d32-9721-2a65df4c16c6', 'cf5b2338-c7e4-5dbf-8a36-6611fde093dc', 3, 'Type mismatch'),
('754cca74-dbe6-57e3-9c83-eb708ccd95bd', '3cb33e4a-e917-521f-a5b7-9e96608c848b', 0, 'None; the search succeeds'),
('b3adaa89-95a1-51a6-940e-8c7f3bd979e7', '3cb33e4a-e917-521f-a5b7-9e96608c848b', 1, 'An infinite loop because lo can stay equal to mid'),
('3ec30937-2564-5bef-bd25-1d2c436f273c', '3cb33e4a-e917-521f-a5b7-9e96608c848b', 2, 'An off-by-one that misses the last element'),
('9b9805ac-79c0-57b9-ada4-a6f66e97a8ce', '3cb33e4a-e917-521f-a5b7-9e96608c848b', 3, 'A type mismatch'),
('2b1fe19b-e5bb-5f22-a820-d99867617c7e', '62224a1c-7b38-5657-8df1-37bb8061fe0d', 0, 'Returns 0'),
('1757e2bb-32c5-5c5c-a9ea-5284a8e8d8bd', '62224a1c-7b38-5657-8df1-37bb8061fe0d', 1, 'Stack overflow due to infinite recursion'),
('26d3d3eb-3ccd-529b-b554-2f871f66abd7', '62224a1c-7b38-5657-8df1-37bb8061fe0d', 2, 'Returns 1'),
('1c98807f-25b6-56ac-aa5b-7e15b70eccb0', '62224a1c-7b38-5657-8df1-37bb8061fe0d', 3, 'Type mismatch'),
('7d1afeda-39ee-5fcf-a07c-0212100f8e03', '9416808d-2f65-5db6-8637-506c6c55457d', 0, 'The counter is a string'),
('b7fcdc18-9417-565c-97a9-26138638468d', '9416808d-2f65-5db6-8637-506c6c55457d', 1, 'Lost updates from non-atomic read-modify-write'),
('e653bcce-e9a6-520f-a4e7-bbfc043e5fa8', '9416808d-2f65-5db6-8637-506c6c55457d', 2, 'Integer overflow'),
('b190875a-baa3-565f-a34c-0dbc470a6148', '9416808d-2f65-5db6-8637-506c6c55457d', 3, 'Stack overflow'),
('69da51da-1c60-5a27-9f40-f90ff6f6ecca', 'f0bb062d-e8de-5f4a-b389-fc4dbdd3c1b9', 0, 'Processes all 5'),
('10c2125a-29cf-560f-99ad-e23522d79b72', 'f0bb062d-e8de-5f4a-b389-fc4dbdd3c1b9', 1, 'Processes only indices 1 to 4, missing the last element'),
('ff0e30ad-ad83-5472-a87f-0b1e5f1fff82', 'f0bb062d-e8de-5f4a-b389-fc4dbdd3c1b9', 2, 'Processes 6 elements'),
('40e99974-4f47-50ce-993c-2ce5224c0925', 'f0bb062d-e8de-5f4a-b389-fc4dbdd3c1b9', 3, 'Loop never runs'),
('6e097d34-ce8b-54b7-a9bb-c1f8af8f6f2f', 'f59114ef-f2a9-5825-b28d-658db509c443', 0, '[1,2,3]'),
('ef69deae-a4d6-5ace-8f73-c8ca13203b60', 'f59114ef-f2a9-5825-b28d-658db509c443', 1, '[2,1,3]'),
('fcfffc58-b70a-5946-ac1d-cdf4bfd66cfd', 'f59114ef-f2a9-5825-b28d-658db509c443', 2, '[2,3,1]'),
('eeb11a36-e64f-511a-8f11-3d0e809aecca', 'f59114ef-f2a9-5825-b28d-658db509c443', 3, '[1,3,2]'),
('a3c42fba-2ac2-5415-b0df-c549f34dbd6f', '2b3905e1-63ea-5a0f-94e0-9f404204b99f', 0, 'The operation takes one second'),
('ad4e1676-ddf3-5250-85e5-c2fc25f22bef', '2b3905e1-63ea-5a0f-94e0-9f404204b99f', 1, 'The running time is constant regardless of input size'),
('4eb6b74a-c647-5e85-9dce-3470cace5e06', '2b3905e1-63ea-5a0f-94e0-9f404204b99f', 2, 'The operation never runs'),
('3c96dbd0-0deb-5afa-9d87-eb62e1241ab4', '2b3905e1-63ea-5a0f-94e0-9f404204b99f', 3, 'The operation takes 1/n time'),
('be105278-1d57-51e9-9909-ea4aeb81e38d', 'a60e0608-e8ab-5744-9ee2-1ad19bc3ba1c', 0, 'Grows linearly with input size'),
('9dc70a5a-7abd-50d5-a8cb-5a18c2870c65', 'a60e0608-e8ab-5744-9ee2-1ad19bc3ba1c', 1, 'Grows quadratically'),
('f255533b-4233-5865-af02-1256ffe9b755', 'a60e0608-e8ab-5744-9ee2-1ad19bc3ba1c', 2, 'Is constant'),
('fc98cf77-2989-59f8-adec-49a2cc2b8d18', 'a60e0608-e8ab-5744-9ee2-1ad19bc3ba1c', 3, 'Grows logarithmically'),
('9cf4ce15-9888-5f19-9ac1-5d116be179da', 'a8a96c27-bd60-5ce9-be4f-5fe93718bc6f', 0, 'Performance on the hardest input'),
('ae1f99e6-3a54-50da-8a16-64d069209186', 'a8a96c27-bd60-5ce9-be4f-5fe93718bc6f', 1, 'Performance on the most favourable input'),
('6d9e5a18-61e1-5762-abf1-e951bdc140a7', 'a8a96c27-bd60-5ce9-be4f-5fe93718bc6f', 2, 'Average performance'),
('4d57a51e-7939-5a4f-ac30-d946e39acee3', 'a8a96c27-bd60-5ce9-be4f-5fe93718bc6f', 3, 'Worst possible input'),
('cbd4ddcf-e3ce-5941-bf47-77ad906877f6', '82691404-eefd-5ba8-8a94-a211bd4594e5', 0, 'Best performance'),
('9f7905e7-452a-5632-9b25-81da29b1de0c', '82691404-eefd-5ba8-8a94-a211bd4594e5', 1, 'Typical performance'),
('6cdf28a5-dd1a-5ad4-be5a-18ebd06aa24f', '82691404-eefd-5ba8-8a94-a211bd4594e5', 2, 'Worst input scenario'),
('9f45ded9-fd6c-5fd7-aa8e-5d1fcdbb8cdd', '82691404-eefd-5ba8-8a94-a211bd4594e5', 3, 'Performance on average data'),
('16365f4a-a9db-5f9e-949e-4bca6a780878', 'b4a8d741-972f-5d0a-ad07-7abead1a9a1f', 0, 'Best-case behaviour'),
('7f7a97f8-ddd3-5428-b472-9075d735bbd6', 'b4a8d741-972f-5d0a-ad07-7abead1a9a1f', 1, 'Expected behaviour on typical inputs'),
('2be3ab3b-7ce4-536b-9c4c-853b53038d5b', 'b4a8d741-972f-5d0a-ad07-7abead1a9a1f', 2, 'Worst-case behaviour'),
('1e18ba3b-1088-50e0-8fb2-141e2a3936f1', 'b4a8d741-972f-5d0a-ad07-7abead1a9a1f', 3, 'Memory usage only'),
('206da8ea-7366-5295-b824-e58185cd345f', '31b9caa7-6b52-5750-b6a0-e2c9c7092de5', 0, 'O(1)'),
('fe701d32-671f-57c7-867e-be18c51fb2c6', '31b9caa7-6b52-5750-b6a0-e2c9c7092de5', 1, 'O(log n)'),
('fd9c3d6a-5ba7-50a5-8598-508937c9c501', '31b9caa7-6b52-5750-b6a0-e2c9c7092de5', 2, 'O(n)'),
('1b1c1e9a-e12d-59b4-9990-d13f6da04053', '31b9caa7-6b52-5750-b6a0-e2c9c7092de5', 3, 'O(n²)'),
('77764848-1fa2-57f0-ae80-deffbe3c4b7d', 'cc592d8f-4015-58e1-a8eb-5226b25244f2', 0, 'Randomly ordered'),
('4a48d156-2023-59ca-85cd-e56e6dc37b71', 'cc592d8f-4015-58e1-a8eb-5226b25244f2', 1, 'Sorted'),
('969064b5-d665-52a1-a1e0-ca97a5bb19aa', 'cc592d8f-4015-58e1-a8eb-5226b25244f2', 2, 'Fully populated'),
('6d406a0b-1b75-5414-9480-b5645f169e41', 'cc592d8f-4015-58e1-a8eb-5226b25244f2', 3, 'All negative'),
('f3db8822-6360-551a-a95b-90ea96e89b12', 'cd3e7aca-35e7-5e3c-9c74-86ad5a9b497e', 0, 'Finding the minimum of an unsorted list'),
('58b08e08-da58-57a9-89b6-1e684307a4a1', 'cd3e7aca-35e7-5e3c-9c74-86ad5a9b497e', 1, 'Accessing an array element by index'),
('1996c499-7f4f-5207-969a-b6fe2e03566c', 'cd3e7aca-35e7-5e3c-9c74-86ad5a9b497e', 2, 'Sorting n elements'),
('e4089b7e-ea76-58a1-8529-d8cae67fac22', 'cd3e7aca-35e7-5e3c-9c74-86ad5a9b497e', 3, 'Searching a linked list'),
('cd15ba6a-a587-5f5f-9f79-a45fa6c1a32d', '4452c45a-cf32-5567-9ae1-453ad86c6c83', 0, 'A single loop over n items'),
('0cb1c124-c4ff-5e4c-b382-02b96397873c', '4452c45a-cf32-5567-9ae1-453ad86c6c83', 1, 'Two nested loops each over n items'),
('0c82ce47-5bcc-55c1-b7fa-b8d295e44cab', '4452c45a-cf32-5567-9ae1-453ad86c6c83', 2, 'A constant-time lookup'),
('c98e7586-944b-59c2-976b-b890aa05d9cf', '4452c45a-cf32-5567-9ae1-453ad86c6c83', 3, 'A binary search'),
('ed829fe8-5d56-535f-a433-978ecedaf5bb', 'd04c36c2-79e6-57d2-b4d0-ef8ad00b8ad5', 0, 'Time to run'),
('03563ed9-b190-58d1-85fc-3f71ea265851', 'd04c36c2-79e6-57d2-b4d0-ef8ad00b8ad5', 1, 'Extra memory used relative to input size'),
('c0ee3328-5451-56c7-982f-ff9e9fbf8c51', 'd04c36c2-79e6-57d2-b4d0-ef8ad00b8ad5', 2, 'Disk size only'),
('00a13f1a-3609-5540-b55b-328d16338cad', 'd04c36c2-79e6-57d2-b4d0-ef8ad00b8ad5', 3, 'Network usage'),
('11c9e50f-4995-538a-b3e7-73d94a80841a', 'f1bb5eb7-a56a-5727-b6c3-0a3aa7d00bff', 0, 'Memory use'),
('05eeb7d6-f9b0-505f-b10c-91d968469a56', 'f1bb5eb7-a56a-5727-b6c3-0a3aa7d00bff', 1, 'Growth of operations as input grows'),
('8124a733-8f4e-50ae-9706-688e9c6a5c72', 'f1bb5eb7-a56a-5727-b6c3-0a3aa7d00bff', 2, 'Network bandwidth'),
('f8693a08-55c1-5b49-9ef0-3f1aeeb0008f', 'f1bb5eb7-a56a-5727-b6c3-0a3aa7d00bff', 3, 'Disk usage'),
('91ca4ba8-df83-53eb-a6cf-1eca7bd62228', '6545907d-6bbd-5a37-9c69-c135ea0b72e2', 0, 'Exact operation counts'),
('00df4f74-68c2-5c5e-baff-98357a4fcf06', '6545907d-6bbd-5a37-9c69-c135ea0b72e2', 1, 'An upper bound on growth rate'),
('0cd736ac-e366-5740-a531-9b44f8a272c2', '6545907d-6bbd-5a37-9c69-c135ea0b72e2', 2, 'Memory layout'),
('b7bbc6fe-8128-5920-941e-9c9129752553', '6545907d-6bbd-5a37-9c69-c135ea0b72e2', 3, 'Compiler optimisations'),
('9368f5f8-67ba-56dc-b4a8-3eb16760b251', 'a00b13d5-e7df-5e91-a875-1c187b04152d', 0, 'Grows very slowly as input doubles'),
('88cbad27-c66e-5d17-a522-ef2ca15f27ef', 'a00b13d5-e7df-5e91-a875-1c187b04152d', 1, 'Doubles when input doubles'),
('ce79d7cd-101f-57dc-97ae-a2b9ba38c45f', 'a00b13d5-e7df-5e91-a875-1c187b04152d', 2, 'Halves when input halves'),
('f87ed3f5-dbca-55b6-81b2-d35d8220a687', 'a00b13d5-e7df-5e91-a875-1c187b04152d', 3, 'Is constant'),
('a3d75a43-05d9-5d49-8060-ed36e642a3ee', '2d6ea937-98f2-5fcf-8b35-0a8dfaf062a1', 0, 'O(n)'),
('99f8b10c-2219-53dc-adf7-ada928108058', '2d6ea937-98f2-5fcf-8b35-0a8dfaf062a1', 1, 'O(n²)'),
('a3c854d2-534b-5b74-bcdd-7f207609eb4d', '2d6ea937-98f2-5fcf-8b35-0a8dfaf062a1', 2, 'They grow at the same rate'),
('03d34cfc-5af0-57c1-8e8b-5dafd8d0bafc', '2d6ea937-98f2-5fcf-8b35-0a8dfaf062a1', 3, 'Neither grows'),
('3947ef94-ab66-5115-b378-8b78c2762ca9', '6e48f661-8d1f-5e8c-8141-1bade030e9e9', 0, 'O(n)'),
('07ceb5c9-4a45-5d1a-94b0-dbc12df99606', '6e48f661-8d1f-5e8c-8141-1bade030e9e9', 1, 'O(log n)'),
('2fffe5b4-ef42-545c-9bbb-30a9dec60446', '6e48f661-8d1f-5e8c-8141-1bade030e9e9', 2, 'O(n²)'),
('b8f37d8d-e420-58ea-982b-7c15641a54ee', '6e48f661-8d1f-5e8c-8141-1bade030e9e9', 3, 'O(n log n)'),
('3513ab88-21c6-571d-a0ef-8321db92d936', '95521d2c-39bf-5104-91ca-7debe66e03d2', 0, 'It does not'),
('34f445d9-e575-5a3b-b677-7fc7cf47eee4', '95521d2c-39bf-5104-91ca-7debe66e03d2', 1, 'Slow algorithms may become infeasible as input grows'),
('c2a3cf55-e834-5511-863c-6fb5c775a839', '95521d2c-39bf-5104-91ca-7debe66e03d2', 2, 'It reduces memory to zero'),
('c4c56b22-0815-55f0-b6b6-1f5303fac7af', '95521d2c-39bf-5104-91ca-7debe66e03d2', 3, 'It removes all bugs'),
('f06d3d86-80b5-53a1-8baf-3f29c6af516a', '6275ff7a-4641-5bab-a666-86208ea3179f', 0, 'Small inputs only'),
('e532590b-0fd0-5a09-aeb1-ea9928d25556', '6275ff7a-4641-5bab-a666-86208ea3179f', 1, 'Large-input behaviour while ignoring constants'),
('114f3da1-3040-528f-babc-a581f59668d1', '6275ff7a-4641-5bab-a666-86208ea3179f', 2, 'Compiler speed'),
('c011db26-6022-5d9c-9b2f-6172a2edd87f', '6275ff7a-4641-5bab-a666-86208ea3179f', 3, 'GUI layout'),
('3c53653e-b090-5f29-81a3-6762d08a5f07', '6bb34fe3-b890-560d-87eb-6405fcfcfbb3', 0, 'k'),
('399fedf8-2dfd-58d0-ad49-aea0f3af3897', '6bb34fe3-b890-560d-87eb-6405fcfcfbb3', 1, 'n'),
('b7a6cc42-06a2-5130-9771-240522bcbef9', '6bb34fe3-b890-560d-87eb-6405fcfcfbb3', 2, 'm'),
('59d0523c-9a47-5814-b37a-1e0284b26e04', '6bb34fe3-b890-560d-87eb-6405fcfcfbb3', 3, 'x'),
('632f1cf8-b2ab-50a2-9090-db08e3ec5af1', 'b4927f6b-d043-5ab9-b3fc-c81ec4ba132d', 0, 'O(1), O(log n), O(n), O(n²)'),
('fe398dae-8ee8-5ac3-bba4-967c4e8e923e', 'b4927f6b-d043-5ab9-b3fc-c81ec4ba132d', 1, 'O(n²), O(n), O(log n), O(1)'),
('121f6cc5-a60e-5767-967f-814756c25ebd', 'b4927f6b-d043-5ab9-b3fc-c81ec4ba132d', 2, 'O(n), O(1), O(n²), O(log n)'),
('843d8491-2a2e-52fd-8a49-bd44681f48ab', 'b4927f6b-d043-5ab9-b3fc-c81ec4ba132d', 3, 'O(log n), O(1), O(n), O(n²)'),
('1a5b91b8-8933-54d7-a4ae-d0030a76b341', 'cd276d45-b2bd-5ee3-8915-211431d5ee8a', 0, 'O(log n)'),
('03b65691-dc57-5782-8abf-6c232e030661', 'cd276d45-b2bd-5ee3-8915-211431d5ee8a', 1, 'O(n)'),
('8c449153-ed39-542f-a871-7154b49a5ded', 'cd276d45-b2bd-5ee3-8915-211431d5ee8a', 2, 'O(n log n)'),
('0c6ce11b-cc96-55e7-9d28-5cf851e5ad1c', 'cd276d45-b2bd-5ee3-8915-211431d5ee8a', 3, 'O(n²)'),
('701cafcd-2c74-587b-a6f2-6e4aca6e92be', '391fbd6f-e8ee-5d21-8f8b-0c6a163839dd', 0, 'O(1)'),
('f9724412-2540-58fd-9113-bf89e1343b83', '391fbd6f-e8ee-5d21-8f8b-0c6a163839dd', 1, 'O(log n)'),
('54dddd6c-e75c-54b9-ac15-1652d16970e3', '391fbd6f-e8ee-5d21-8f8b-0c6a163839dd', 2, 'O(n)'),
('e10514ae-a0e4-5556-b2f5-d41088ffea7e', '391fbd6f-e8ee-5d21-8f8b-0c6a163839dd', 3, 'O(n²)'),
('b52d3feb-06c4-50e1-b546-c4fbf818855c', '06588fd1-c76d-529a-bffc-d94c80727fcc', 0, 'O(n)'),
('2cff5687-6956-5c1f-863f-68f44af8379c', '06588fd1-c76d-529a-bffc-d94c80727fcc', 1, 'O(n log n)'),
('8a6d12aa-7eed-5686-997c-7a7d19e89485', '06588fd1-c76d-529a-bffc-d94c80727fcc', 2, 'O(n²)'),
('c66bf949-5b46-5b62-80af-eb710b1cc737', '06588fd1-c76d-529a-bffc-d94c80727fcc', 3, 'O(2n)'),
('b9c7f595-3023-5ca9-a001-e84e16750567', '9b6c46b2-a8b4-533a-bbc5-85a83e5607ab', 0, '10'),
('e169c733-877f-57fb-91a7-63f42c1d1bca', '9b6c46b2-a8b4-533a-bbc5-85a83e5607ab', 1, '32'),
('cdc90c0f-4097-5539-9a8b-13cec771229d', '9b6c46b2-a8b4-533a-bbc5-85a83e5607ab', 2, '1024'),
('b72ab707-9a8d-560a-a34b-04daa13ea839', '9b6c46b2-a8b4-533a-bbc5-85a83e5607ab', 3, '100'),
('646c64f6-ca56-5e09-b45a-abb606221caa', '4fda407c-1f6d-594e-a24f-1adc59c68d42', 0, 'A'),
('8aa03de1-36ab-5835-a302-e35f9ae7ee0c', '4fda407c-1f6d-594e-a24f-1adc59c68d42', 1, 'B'),
('e1c846f4-bf19-5ef6-973d-9993b0e6f0f5', '4fda407c-1f6d-594e-a24f-1adc59c68d42', 2, 'Equal'),
('e91acf3e-fee4-5d4f-8945-844f2ad3bcf2', '4fda407c-1f6d-594e-a24f-1adc59c68d42', 3, 'Neither'),
('19668986-e2d8-5573-a2fc-da691b6910a6', '72b58482-cc73-5c40-b3b6-7819a258622a', 0, 'Quadratic is always faster'),
('438c0fd1-5629-573b-9cc9-771a29078902', '72b58482-cc73-5c40-b3b6-7819a258622a', 1, 'Lower constant factors can dominate at small n'),
('fd785764-d66d-5aa4-8de9-c8a6cb387911', '72b58482-cc73-5c40-b3b6-7819a258622a', 2, 'It uses less memory'),
('04e9ee82-f6d8-51ba-a2f3-6b8d31fd0e82', '72b58482-cc73-5c40-b3b6-7819a258622a', 3, 'It is correct more often'),
('4b4177a1-f2cc-53ff-82b3-3121bbabbddd', 'b4b3b2c1-816a-5d33-94a5-51c92720cff2', 0, 'O(1)'),
('589e9898-595f-5baa-8759-7b843f670562', 'b4b3b2c1-816a-5d33-94a5-51c92720cff2', 1, 'O(log n)'),
('2d8bad4c-fa72-5cc3-b419-a9a530f263f2', 'b4b3b2c1-816a-5d33-94a5-51c92720cff2', 2, 'O(n)'),
('5a2e37fa-185e-58ef-acaf-42e92344a807', 'b4b3b2c1-816a-5d33-94a5-51c92720cff2', 3, 'O(n²)'),
('522c4e44-d7f1-50bb-8a04-865366df3b7f', 'e3ea01fe-dd0e-5d63-9e16-fd8278f8b341', 0, 'n'),
('107fdf53-459e-5b52-9dd0-d10df8b12699', 'e3ea01fe-dd0e-5d63-9e16-fd8278f8b341', 1, 'n(n+1)/2'),
('a3cd0582-8dc3-5e10-9fa4-cab793903d77', 'e3ea01fe-dd0e-5d63-9e16-fd8278f8b341', 2, 'n²'),
('11ef4c6e-bf05-5231-9597-84ed54e71243', 'e3ea01fe-dd0e-5d63-9e16-fd8278f8b341', 3, 'n log n'),
('1712081f-631e-50ab-b5c4-a0f871f34f28', '9a6c78e0-dbaa-53ad-9f02-97f559dff3f0', 0, 'O(1)'),
('59d16e0e-4e5e-565a-be06-7d9068a12320', '9a6c78e0-dbaa-53ad-9f02-97f559dff3f0', 1, 'O(log n)'),
('b2f9a4f2-2ae1-5405-94a2-fccf437b0973', '9a6c78e0-dbaa-53ad-9f02-97f559dff3f0', 2, 'O(n)'),
('984d76f3-ca83-536a-94e6-1dfa042dada7', '9a6c78e0-dbaa-53ad-9f02-97f559dff3f0', 3, 'O(n²)'),
('cdeee03b-e8d1-5f4f-b4ab-9865a39fed41', 'c80e31de-991f-5322-94f9-43a36a84770a', 0, 'O(1)'),
('bb46ba03-5201-5541-9177-09a34b7b5a56', 'c80e31de-991f-5322-94f9-43a36a84770a', 1, 'O(log n)'),
('0d248882-e47f-5478-8265-61f22cf64065', 'c80e31de-991f-5322-94f9-43a36a84770a', 2, 'O(n)'),
('4b5f0133-7bf8-52f7-9144-22fd5a36602d', 'c80e31de-991f-5322-94f9-43a36a84770a', 3, 'O(n²)'),
('a5e61ccb-c93c-547f-bb50-10fb89da5e2b', 'e47ad170-a79a-52b1-8e36-864da6ae9e1c', 0, 'Using more memory can reduce time (e.g., caching)'),
('270b7597-dfe4-58ae-af84-5d19a319c772', 'e47ad170-a79a-52b1-8e36-864da6ae9e1c', 1, 'Using more memory always slows execution'),
('872cce00-664a-5315-ab98-f279f7529167', 'e47ad170-a79a-52b1-8e36-864da6ae9e1c', 2, 'Space and time are unrelated'),
('992298ca-3b30-5ffb-bd44-67119450e5ad', 'e47ad170-a79a-52b1-8e36-864da6ae9e1c', 3, 'Faster always uses less memory'),
('8a391042-9c59-5580-bf34-80d5ca66fb46', 'f1055173-d47d-5ae0-8b91-cb830078f63e', 0, 'O(n)'),
('2e8bdc57-0e51-577e-88a5-d974052f022c', 'f1055173-d47d-5ae0-8b91-cb830078f63e', 1, 'O(2n²)'),
('cdfdc7b2-6dd6-5155-9877-d4553e4f6f04', 'f1055173-d47d-5ae0-8b91-cb830078f63e', 2, 'O(n²)'),
('2df3b8c1-5146-5218-bec8-f2a88919afcc', 'f1055173-d47d-5ae0-8b91-cb830078f63e', 3, 'O(log n)'),
('1c9c5236-5850-5b82-84b9-017dd4b94fd1', '489b2c65-1669-5cde-87d7-2d18a53f8954', 0, 'n'),
('41df97b2-086f-52df-8272-23dcd4392ce0', '489b2c65-1669-5cde-87d7-2d18a53f8954', 1, 'n log n'),
('cafd2a06-fac0-5d2c-8ee9-d02d9acaa505', '489b2c65-1669-5cde-87d7-2d18a53f8954', 2, 'n(n+1)/2'),
('40732179-8b8f-5991-883c-4eeee15c5e31', '489b2c65-1669-5cde-87d7-2d18a53f8954', 3, 'n²'),
('323f3dfd-e273-5db3-9ae1-fb63b5fe395b', '9ec349f9-9435-526d-9c1a-30f8fbe89452', 0, 'O(log n)'),
('06b3adbb-2863-5f97-a13d-c3175d90b2a0', '9ec349f9-9435-526d-9c1a-30f8fbe89452', 1, 'O(n)'),
('7048794c-9705-5b26-a1f2-8b08605aff96', '9ec349f9-9435-526d-9c1a-30f8fbe89452', 2, 'O(n log n)'),
('2633a3b6-5dc9-5155-abf5-768c34814d9a', '9ec349f9-9435-526d-9c1a-30f8fbe89452', 3, 'O(n²)'),
('794d903a-6d65-5d78-9294-a3ea6ddfe869', '5b6f5247-3bab-57ee-ab0d-5de15cc95257', 0, 'n < 2000'),
('c75e261a-c692-56ca-81a7-fdf8b304b6f7', '5b6f5247-3bab-57ee-ab0d-5de15cc95257', 1, 'n > 2000'),
('ae6d1d9e-ff1f-5b1e-8bad-f878eb2bc598', '5b6f5247-3bab-57ee-ab0d-5de15cc95257', 2, 'n = 0 only'),
('3f8a0cbc-e7fe-5551-b2c4-c04b2a886568', '5b6f5247-3bab-57ee-ab0d-5de15cc95257', 3, 'never'),
('e5abadfe-970d-5aa1-a130-8a45b516469f', '743e7b92-3655-5dc6-9545-d4c9944130c4', 0, 'O(1)'),
('92b83af7-76fc-5b5e-9368-6ee70900ff2b', '743e7b92-3655-5dc6-9545-d4c9944130c4', 1, 'O(log n)'),
('729c0e39-7c0e-5a8a-94df-52817cfa233d', '743e7b92-3655-5dc6-9545-d4c9944130c4', 2, 'O(n)'),
('3501b9e0-3ab8-526a-b193-b230b88670a8', '743e7b92-3655-5dc6-9545-d4c9944130c4', 3, 'O(n log n)'),
('376b59b1-821d-53e5-ba14-7552351a99bd', 'ab106493-7cf7-5563-8628-0b3c2bcf0dba', 0, 'O(1)'),
('a8ee06be-d7c2-598e-8846-a222b58987f0', 'ab106493-7cf7-5563-8628-0b3c2bcf0dba', 1, 'O(log n)'),
('f69f69cb-ca46-53b0-a8c4-67080cf14e9a', 'ab106493-7cf7-5563-8628-0b3c2bcf0dba', 2, 'O(n)'),
('a3c087b9-c20b-55c3-9123-6dff15a9cb2a', 'ab106493-7cf7-5563-8628-0b3c2bcf0dba', 3, 'O(n²)'),
('f767e294-131b-5d94-9e20-ef4f1149b6ba', '053bea3f-a857-516f-ac8b-965e1af89dc4', 0, '24'),
('450bdc58-74e4-534f-80c5-71e945d33096', '053bea3f-a857-516f-ac8b-965e1af89dc4', 1, '25'),
('0b1371fb-2408-5798-86a4-3410deefb406', '053bea3f-a857-516f-ac8b-965e1af89dc4', 2, '30'),
('187648f6-61c6-5a4b-8ff5-a9c11674081a', '053bea3f-a857-516f-ac8b-965e1af89dc4', 3, '35'),
('445b8156-380e-5d21-883b-a14a5f89e82f', '7387d1a6-b9a8-5c0b-8a81-c0578f108af6', 0, 'S'),
('d2cab0bc-c936-5a44-a4f7-bc66d50a7180', '7387d1a6-b9a8-5c0b-8a81-c0578f108af6', 1, 'R'),
('beaf661e-883a-505e-aa2d-d6c255f94ee0', '7387d1a6-b9a8-5c0b-8a81-c0578f108af6', 2, 'Q'),
('5b9fdd66-b5f4-5911-87a1-735ca663b2a7', '7387d1a6-b9a8-5c0b-8a81-c0578f108af6', 3, 'U'),
('6d038036-872a-5caa-af2c-ed4d281872be', '144fe4b3-0755-5def-914e-d0240849ee44', 0, '4'),
('9fcba667-2775-51b8-8ef8-080e6ead5ff2', '144fe4b3-0755-5def-914e-d0240849ee44', 1, '9'),
('4d3999f4-9cd3-58af-8512-47554765b585', '144fe4b3-0755-5def-914e-d0240849ee44', 2, '20'),
('b1429a7a-f2df-549f-b677-85932d840639', '144fe4b3-0755-5def-914e-d0240849ee44', 3, '25'),
('9dc63d46-9409-5263-b486-b655374e3366', 'b03eb9b9-cac0-52c8-aca3-9fea0a1f1b6e', 0, 'Canvas'),
('c941a399-7460-599c-9620-d673870fc535', 'b03eb9b9-cac0-52c8-aca3-9fea0a1f1b6e', 1, 'Museum'),
('a882d1f9-4ba6-5f69-bdad-33aa4ec75286', 'b03eb9b9-cac0-52c8-aca3-9fea0a1f1b6e', 2, 'Artist'),
('a0c9aa9a-7c48-5beb-971d-b2c2d8fe4812', 'b03eb9b9-cac0-52c8-aca3-9fea0a1f1b6e', 3, 'Frame')
ON CONFLICT (id) DO UPDATE SET
  option_text = EXCLUDED.option_text;

INSERT INTO question_options (id, question_id, option_order, option_text)
VALUES
('c81a7f72-3a75-52a0-9376-db35e5d23564', 'f563e9fe-7000-5a99-97a8-b74ffcb41179', 0, 'A constant ratio between terms'),
('3bc196d7-8a82-5ad6-b4f1-c3aa8ad7de3c', 'f563e9fe-7000-5a99-97a8-b74ffcb41179', 1, 'A constant difference between terms'),
('ce80be13-8c9e-5ee1-b7b4-f0932f040663', 'f563e9fe-7000-5a99-97a8-b74ffcb41179', 2, 'Terms that double'),
('33d72c75-fc80-525e-8e3a-df01a1b967da', 'f563e9fe-7000-5a99-97a8-b74ffcb41179', 3, 'Random terms'),
('d6192055-28bf-59bb-86a4-636fa8a25094', '4ab59449-3236-5b7d-8e3b-58ad221e6a47', 0, 'Constant difference'),
('898559a6-ea72-58df-b62e-4cd3500727ec', '4ab59449-3236-5b7d-8e3b-58ad221e6a47', 1, 'Constant ratio between successive terms'),
('de04df0b-92b1-543c-b41b-77a28726a5a6', '4ab59449-3236-5b7d-8e3b-58ad221e6a47', 2, 'Alternating signs only'),
('cfe8d579-e0f6-55d1-87c4-2cb30ff13599', '4ab59449-3236-5b7d-8e3b-58ad221e6a47', 3, 'No pattern'),
('ccf74106-3524-5d3b-a204-6b7fb6bbfde2', '7eb45cbd-70e9-5fe6-b81b-e777555650f6', 0, '1, 1, 2, 3, 5, 8'),
('764db828-5295-5d37-a14f-71bc7595daf7', '7eb45cbd-70e9-5fe6-b81b-e777555650f6', 1, '1, 2, 3, 4, 5, 6'),
('3152bf20-6fa6-52f2-8753-043ce00a75d3', '7eb45cbd-70e9-5fe6-b81b-e777555650f6', 2, '1, 4, 9, 16, 25'),
('c19bb2e8-4aca-54ee-8b85-165fe1bc16d8', '7eb45cbd-70e9-5fe6-b81b-e777555650f6', 3, '2, 4, 8, 16, 32'),
('4a2b56b7-ff82-5022-b5a6-351b53c01832', '4f7a950a-a2b6-5b71-a040-4e9b05940c8d', 0, 'Random guessing'),
('ad1c6a03-1ff3-5a6c-b007-9a4e3b99292b', '4f7a950a-a2b6-5b71-a040-4e9b05940c8d', 1, 'Detecting regularities that allow prediction'),
('8d35ed5e-ec23-56b4-994b-bf8860a7440e', '4f7a950a-a2b6-5b71-a040-4e9b05940c8d', 2, 'Memorizing data'),
('af6f5c51-d72c-5b9f-a4bf-c4af517b6fd0', '4f7a950a-a2b6-5b71-a040-4e9b05940c8d', 3, 'Ignoring data'),
('ea32cc11-fe58-5e4e-a436-d22165736e1a', '666d0462-7792-5907-b3cf-b10df190d514', 0, 'Repeating one case'),
('18f62621-09b5-529e-83a3-c4e2ff763263', '666d0462-7792-5907-b3cf-b10df190d514', 1, 'Inferring a rule from specific examples'),
('0740c0d6-cdac-58ac-b69f-9c2e59967ad6', '666d0462-7792-5907-b3cf-b10df190d514', 2, 'Ignoring exceptions'),
('535feae1-d541-58d2-afee-aef5187a2329', '666d0462-7792-5907-b3cf-b10df190d514', 3, 'Copying an answer'),
('20888a8b-9f03-5748-8526-cc4f977db635', '825e7927-a868-58c8-9ea9-1074aa073aac', 0, '10'),
('2ab9e5fc-334a-5064-9b88-1de4b800bf5b', '825e7927-a868-58c8-9ea9-1074aa073aac', 1, '12'),
('a3189d1b-e1e3-591f-b51e-f7d1f8fc49b7', '825e7927-a868-58c8-9ea9-1074aa073aac', 2, '14'),
('cca4aa2a-1309-57c5-9c28-1ebfbfad7252', '825e7927-a868-58c8-9ea9-1074aa073aac', 3, '16'),
('760a1a89-ed2b-599b-a377-45f03d4e6d7a', '2ffafd56-209d-5a6a-b333-cbc5018f0c07', 0, '5'),
('ac7c49ae-643e-5231-bf3d-76086ada8744', '2ffafd56-209d-5a6a-b333-cbc5018f0c07', 1, '20'),
('b3425803-5abd-56d8-9b74-1e8b557677d5', '2ffafd56-209d-5a6a-b333-cbc5018f0c07', 2, '32'),
('c6f36de5-a3f9-5d72-9e73-9970a2f10fe3', '2ffafd56-209d-5a6a-b333-cbc5018f0c07', 3, '24'),
('6d88a253-1107-59cd-9f0b-e66fc1fec2c7', '280a00f1-d2b1-5cf0-8f51-581d786f3969', 0, '14'),
('79b6e683-c3b7-5b02-a635-6e6f92712bd3', '280a00f1-d2b1-5cf0-8f51-581d786f3969', 1, '16'),
('5db6470b-6c8d-55d3-8fc8-ef5d6e807ff1', '280a00f1-d2b1-5cf0-8f51-581d786f3969', 2, '20'),
('35b45f36-6995-588d-a6a3-3ea9a4222083', '280a00f1-d2b1-5cf0-8f51-581d786f3969', 3, '21'),
('3756f924-2df8-558f-92cf-e044a785a87d', '6248bc74-45af-5174-8dbc-d1845c766ba6', 0, '25'),
('aaa177e3-5760-5047-b677-dc69927c2164', '6248bc74-45af-5174-8dbc-d1845c766ba6', 1, '10'),
('fa35d2b2-1bde-51a0-ac91-fbfa12f67e97', '6248bc74-45af-5174-8dbc-d1845c766ba6', 2, '30'),
('2134c443-244a-5ffc-9e7d-4482b1e7a7f6', '6248bc74-45af-5174-8dbc-d1845c766ba6', 3, '125'),
('970c5d7b-3070-5c31-aa49-b64c8251f82f', 'ae90c5a0-df1d-564d-8864-df12077e42fa', 0, 'Add 6'),
('f9e9fa3c-336c-5cc7-94b7-1bc29a0ce04b', 'ae90c5a0-df1d-564d-8864-df12077e42fa', 1, 'Multiply by 3'),
('7c00b71c-bee6-5129-9f46-418cc9ddf3b2', 'ae90c5a0-df1d-564d-8864-df12077e42fa', 2, 'Square the number'),
('0d700d46-07bd-581c-b23d-2bd7de1413d9', 'ae90c5a0-df1d-564d-8864-df12077e42fa', 3, 'Multiply by the next odd number'),
('5637c1df-68c0-59f1-8818-b47f41655b41', '0c8701e6-dd5a-51a6-a4e9-685182cef917', 0, '16'),
('de111aa4-1117-5744-90a1-6b03179eb5b6', '0c8701e6-dd5a-51a6-a4e9-685182cef917', 1, '45'),
('1371a597-9127-57b6-8314-51e00602c68d', '0c8701e6-dd5a-51a6-a4e9-685182cef917', 2, '48'),
('1bcdbe44-53a7-5858-b99d-b1976242bc5d', '0c8701e6-dd5a-51a6-a4e9-685182cef917', 3, '30'),
('464a4b7a-c60c-5cd9-8ca6-1401f2abdaf6', '857c87f5-88d3-544f-b261-1a44cb522358', 0, '13'),
('17f448cd-1904-522b-b195-00439bf8253e', '857c87f5-88d3-544f-b261-1a44cb522358', 1, '15'),
('626e34cc-f4e7-52c4-826b-3fe4ba70f9be', '857c87f5-88d3-544f-b261-1a44cb522358', 2, '16'),
('0025b894-a6b8-5647-9516-fddd1dcdc8be', '857c87f5-88d3-544f-b261-1a44cb522358', 3, '18'),
('8d11c5d6-baf1-521f-9e25-af2f40b5f178', 'bb9aef8b-b189-5326-bf0a-e6fcce9abd02', 0, '60'),
('5b388fb0-a25e-5613-9cc1-fe533749f228', 'bb9aef8b-b189-5326-bf0a-e6fcce9abd02', 1, '65'),
('ef99e620-7360-5c0b-a47f-8831bde55b1b', 'bb9aef8b-b189-5326-bf0a-e6fcce9abd02', 2, '70'),
('bbcc62e0-17b4-5911-8870-80809733e18e', 'bb9aef8b-b189-5326-bf0a-e6fcce9abd02', 3, '75'),
('71f83235-8f70-5a16-a461-e6f8548977b1', '4d29bcf3-85a5-5c7f-b138-a3fe4607b8a2', 0, 'cat'),
('7efe7f3c-9964-54a9-9b0a-4f21fcc4d145', '4d29bcf3-85a5-5c7f-b138-a3fe4607b8a2', 1, 'dog'),
('75e2da0c-ae54-5dd5-891e-f3b49a1a7d5c', '4d29bcf3-85a5-5c7f-b138-a3fe4607b8a2', 2, 'cow'),
('0db1e4a1-0a6d-55ed-a295-460a8c42e026', '4d29bcf3-85a5-5c7f-b138-a3fe4607b8a2', 3, 'table'),
('4765bba2-6307-5299-8d2b-9101043efafd', '69239cd6-2080-5c51-8044-e5dbe4d09c60', 0, 'above'),
('9202e918-b4d8-541b-9e52-ecf98a51e156', '69239cd6-2080-5c51-8044-e5dbe4d09c60', 1, 'down'),
('ccf061a7-14ba-5314-8a9e-65921c7e5b84', '69239cd6-2080-5c51-8044-e5dbe4d09c60', 2, 'high'),
('0245ba3d-a989-5ffb-9096-482905ce86b2', '69239cd6-2080-5c51-8044-e5dbe4d09c60', 3, 'top'),
('f8346c54-8fe3-5731-a6ce-cf5b6a9e14b4', '43340c9d-cc97-56df-857c-398b5e8413c5', 0, 'N'),
('839ff15e-babc-5529-ad8c-2645e51b6b02', '43340c9d-cc97-56df-857c-398b5e8413c5', 1, 'O'),
('2fe9212e-61e9-5725-a87c-7ae852218151', '43340c9d-cc97-56df-857c-398b5e8413c5', 2, 'P'),
('72b94bc8-d7b4-5b0c-bf21-8ee0d5a80902', '43340c9d-cc97-56df-857c-398b5e8413c5', 3, 'Q'),
('b58ede79-6671-54bf-9b90-260b4796b7bc', '5b91ac84-02da-581b-a1aa-adb88cff8f20', 0, '81'),
('afed621b-f879-5517-820e-95736b18bc9f', '5b91ac84-02da-581b-a1aa-adb88cff8f20', 1, '100'),
('6ca6d2c8-e1a1-5596-8b95-eebb9e80bf54', '5b91ac84-02da-581b-a1aa-adb88cff8f20', 2, '125'),
('1c88ee78-2a67-5b79-9002-5182596ae1d5', '5b91ac84-02da-581b-a1aa-adb88cff8f20', 3, '216'),
('02d92430-27eb-54ae-b32a-abe9afbf693a', 'a6d92b64-78a5-5b4f-8686-4717f3130bf3', 0, '2'),
('a58b030d-ad9f-567f-a522-672961faabcc', 'a6d92b64-78a5-5b4f-8686-4717f3130bf3', 1, '4'),
('805f5a8d-b195-566f-90f3-9bb82e6e31aa', 'a6d92b64-78a5-5b4f-8686-4717f3130bf3', 2, '12'),
('010b4da4-2e11-5466-88b2-d1807f2688a6', 'a6d92b64-78a5-5b4f-8686-4717f3130bf3', 3, '16'),
('de23120b-37d5-545e-83e5-009b67b31dc1', 'c805c833-9d59-5edc-87e4-3d38c02392ae', 0, 'sharp'),
('0137750d-891f-5a82-8138-0ec6b6307f00', 'c805c833-9d59-5edc-87e4-3d38c02392ae', 1, 'cut'),
('0abc6732-46e9-58c1-bc1b-63fe48aa4327', 'c805c833-9d59-5edc-87e4-3d38c02392ae', 2, 'metal'),
('4f33e724-b447-5fdb-88f3-34d1749e4ea4', 'c805c833-9d59-5edc-87e4-3d38c02392ae', 3, 'handle'),
('bfe7b0e7-72f0-55be-8e4c-231a14963321', '86e85a21-3cee-5d6a-9d9f-d1c5a9fd9f20', 0, '30'),
('ec6643e3-5f0f-5cae-8309-efd4397ea0d6', '86e85a21-3cee-5d6a-9d9f-d1c5a9fd9f20', 1, '33'),
('999c9907-150d-5a34-9861-52d4e8608c97', '86e85a21-3cee-5d6a-9d9f-d1c5a9fd9f20', 2, '35'),
('4d57bbb0-aef8-5c01-9a30-c60102924419', '86e85a21-3cee-5d6a-9d9f-d1c5a9fd9f20', 3, '38'),
('468dc8fe-c1a7-56f4-97f7-ac60dd25a7fd', 'c5413a9c-a3fd-5609-8eec-39b7adba4de8', 0, '8'),
('70fb8beb-f176-5dec-b6ea-c8ba2fa5e24b', 'c5413a9c-a3fd-5609-8eec-39b7adba4de8', 1, '9'),
('a9bc8631-62f7-57f6-ad5c-eadc7f9a6bd4', 'c5413a9c-a3fd-5609-8eec-39b7adba4de8', 2, '10'),
('a604bb66-26ca-51d0-bd7a-2d24ac58cdbc', 'c5413a9c-a3fd-5609-8eec-39b7adba4de8', 3, '11'),
('09735292-daa7-5ef0-877e-03f3bf0135f2', '79cc3fe2-d437-5ec9-9061-ece5430fb515', 0, '48'),
('2615aeb5-1056-55a5-b7ab-281bb010952a', '79cc3fe2-d437-5ec9-9061-ece5430fb515', 1, '56'),
('1f77f333-022e-54a9-9836-44bb282b7a1c', '79cc3fe2-d437-5ec9-9061-ece5430fb515', 2, '64'),
('ab1c9bf7-727a-57d4-b0d2-35f97d9b42e5', '79cc3fe2-d437-5ec9-9061-ece5430fb515', 3, '72'),
('271683dc-329c-5c45-a5b1-7365e88dc58d', '8cf4f81e-c5f2-57b7-925c-4ecc44b3ea23', 0, 'flower'),
('5b98cdab-ba66-58ee-849a-e3128ad5cfa6', '8cf4f81e-c5f2-57b7-925c-4ecc44b3ea23', 1, 'honey'),
('b2a97c30-f73e-5b4f-a5f9-dfe80214dbc7', '8cf4f81e-c5f2-57b7-925c-4ecc44b3ea23', 2, 'hive'),
('3c16593c-d332-54bd-9c08-d1535de761ba', '8cf4f81e-c5f2-57b7-925c-4ecc44b3ea23', 3, 'sting'),
('b4f3937a-ef66-5b9f-91d0-7d9938393e56', '897c9897-4f16-5092-94b9-1579717dc0e5', 0, 'square'),
('ebedbfe1-add0-5f1d-bc15-3e5b74fe3904', '897c9897-4f16-5092-94b9-1579717dc0e5', 1, 'circle'),
('8a4f37f6-fba5-5b3c-a90b-a40dd1948c9d', '897c9897-4f16-5092-94b9-1579717dc0e5', 2, 'cube'),
('f627d107-0055-5b76-af13-e02cb148e8d1', '897c9897-4f16-5092-94b9-1579717dc0e5', 3, 'triangle'),
('44872447-c45c-5b31-b07b-ff4cc0cc5f5d', '3444196f-4806-5733-b018-ba308ca98e4a', 0, '40'),
('6dd9d8c9-c9fa-5f3c-917a-34b7965c50d0', '3444196f-4806-5733-b018-ba308ca98e4a', 1, '44'),
('d68f7e94-fda3-5764-9de4-0ab9da42e780', '3444196f-4806-5733-b018-ba308ca98e4a', 2, '46'),
('88fb95d8-b729-5a46-8c2f-28758d80ebbb', '3444196f-4806-5733-b018-ba308ca98e4a', 3, '55'),
('35cd3aba-7324-5313-8cb2-212ffa152646', '223d35dc-739c-5260-a7f4-6b370a1298e2', 0, '22'),
('1a0ed2ed-5e05-524e-be2e-a5075d10cd9f', '223d35dc-739c-5260-a7f4-6b370a1298e2', 1, '24'),
('c33e002c-2b9c-5e78-9911-41b46729e95a', '223d35dc-739c-5260-a7f4-6b370a1298e2', 2, '26'),
('f37c847f-a8bb-5134-b169-84760363798d', '223d35dc-739c-5260-a7f4-6b370a1298e2', 3, '28'),
('c941f7d4-4d40-5e06-9031-e74cca3682b0', '73b76fea-c1fa-549c-a5bb-5de8214b689c', 0, '240'),
('81d9c4ec-bb24-5f07-a8fb-85931936dc64', '73b76fea-c1fa-549c-a5bb-5de8214b689c', 1, '360'),
('26daf7aa-d9c7-5e6d-9109-4e165a6d1a23', '73b76fea-c1fa-549c-a5bb-5de8214b689c', 2, '720'),
('f331fd65-8361-58aa-9b94-9641c1801808', '73b76fea-c1fa-549c-a5bb-5de8214b689c', 3, '600'),
('bc8bae9f-c730-57e7-8a3d-45dbb3605c2b', 'd6d7860e-3e27-5e6e-9ce3-e7809f2e00d2', 0, '47'),
('dd27e204-ebd9-5c18-b879-14609140d373', 'd6d7860e-3e27-5e6e-9ce3-e7809f2e00d2', 1, '55'),
('72f172d9-66f6-59f7-a5a7-ec63d0f28b40', 'd6d7860e-3e27-5e6e-9ce3-e7809f2e00d2', 2, '63'),
('05ed9a80-cf72-5953-bee7-b4aafe0b4fff', 'd6d7860e-3e27-5e6e-9ce3-e7809f2e00d2', 3, '71'),
('b55467fd-47fd-5b60-b1b7-dd93a709fc52', '0d70da32-bccd-505a-bcee-0c10cb179450', 0, '6'),
('f72f0f70-77b8-5d72-a8c8-ae2223525e1e', '0d70da32-bccd-505a-bcee-0c10cb179450', 1, '7'),
('f78b83c6-3158-5f13-ae29-5857093f4756', '0d70da32-bccd-505a-bcee-0c10cb179450', 2, '8'),
('b520c540-5e3c-5035-b306-b9d819713768', '0d70da32-bccd-505a-bcee-0c10cb179450', 3, '9'),
('525a2b13-a3bd-53e0-bef3-b93450963c2a', '1c1df76f-e4d4-55b6-b5d1-056dab394110', 0, '9'),
('2dca3492-e9c7-5a73-8249-d326a9df31d3', '1c1df76f-e4d4-55b6-b5d1-056dab394110', 1, '12'),
('8b6382cb-fe62-5a82-867a-a835c9de97bc', '1c1df76f-e4d4-55b6-b5d1-056dab394110', 2, '27'),
('662946cf-fdfc-5a25-a01a-4399d0000a8d', '1c1df76f-e4d4-55b6-b5d1-056dab394110', 3, '6'),
('e22a0f2c-9473-5c0f-9357-f1a1b9330c22', 'c718e8dd-3784-5c2d-a298-9ea07eadeb03', 0, '30'),
('88731d66-f1e5-554e-bb23-b56439cd755a', 'c718e8dd-3784-5c2d-a298-9ea07eadeb03', 1, '33'),
('ed8b6cac-1bec-5d26-9624-092adafa5be7', 'c718e8dd-3784-5c2d-a298-9ea07eadeb03', 2, '35'),
('845cdfc3-fa00-5fc2-a293-5ec85f379f04', 'c718e8dd-3784-5c2d-a298-9ea07eadeb03', 3, '48'),
('5aeeae27-2a14-5489-858a-0f825c17ef66', 'bb4b116d-f257-50c7-a221-9a94aa3093bd', 0, '15'),
('3647c10a-642d-5892-8eb8-165c020aaedc', 'bb4b116d-f257-50c7-a221-9a94aa3093bd', 1, '16'),
('0f22877c-2d66-58fc-94b8-7d87c9329b36', 'bb4b116d-f257-50c7-a221-9a94aa3093bd', 2, '17'),
('2c369e3a-b6c5-5e30-91c7-1e3c54df0ec9', 'bb4b116d-f257-50c7-a221-9a94aa3093bd', 3, '18'),
('294f0b63-11b0-56c8-9c0b-d8a0a7d77ba6', 'e972e559-014c-55b8-8b4e-7a1bfcb30f8f', 0, '0'),
('284325b3-2ed0-5dad-9739-1f4aa9dd1385', 'e972e559-014c-55b8-8b4e-7a1bfcb30f8f', 1, '1'),
('0efb2326-d8fe-5510-bbd0-559d750e3d9d', 'e972e559-014c-55b8-8b4e-7a1bfcb30f8f', 2, '2'),
('c23f7fce-ea32-5706-a539-6ca52edb5394', 'e972e559-014c-55b8-8b4e-7a1bfcb30f8f', 3, '3'),
('48cd58d4-d5c0-51f6-a671-5700cacd1e3b', '93f229d6-75eb-5c8a-abe1-6c2011d4c928', 0, '216'),
('3be11e5a-8301-5a73-8c4e-f7dc2b075564', '93f229d6-75eb-5c8a-abe1-6c2011d4c928', 1, '252'),
('8352120e-bd79-5f94-a937-2688c3db3880', '93f229d6-75eb-5c8a-abe1-6c2011d4c928', 2, '280'),
('c1eeda34-1526-5572-87ea-f54e5f46409f', '93f229d6-75eb-5c8a-abe1-6c2011d4c928', 3, '300'),
('86213080-eff6-5422-836a-e1fc07b6bdac', '4aa5aa68-92eb-5ac5-9fe5-0103e7788942', 0, '188'),
('94ade6e5-7456-5a5d-a28b-1347c46febb3', '4aa5aa68-92eb-5ac5-9fe5-0103e7788942', 1, '282'),
('37db5ef7-539c-57ab-95d2-6be589ccad74', '4aa5aa68-92eb-5ac5-9fe5-0103e7788942', 2, '283'),
('6797d3df-0376-5170-bf72-fba3d14cc505', '4aa5aa68-92eb-5ac5-9fe5-0103e7788942', 3, '376'),
('644bede8-b808-5bec-bea9-171cb46e756c', '9713e813-5c4c-57a8-92cd-f267891f54c9', 0, '1112221'),
('92630adb-2a28-5db5-ad14-a2f17fc844f3', '9713e813-5c4c-57a8-92cd-f267891f54c9', 1, '312211'),
('fab5cba7-7b89-5bc7-b7d7-83de8ed5c89d', '9713e813-5c4c-57a8-92cd-f267891f54c9', 2, '122111'),
('01f75c78-59f5-566a-bf8f-85f36481a692', '9713e813-5c4c-57a8-92cd-f267891f54c9', 3, '212121'),
('3f39db25-0347-5bef-8e99-fd846c045ab1', 'cf3e3d71-e337-5336-a520-e841d3c79f70', 0, '49'),
('c463c266-15d2-5f97-92d4-6b55f093f1dd', 'cf3e3d71-e337-5336-a520-e841d3c79f70', 1, '56'),
('26f89bcc-5a49-5898-85a9-eb7c27edd914', 'cf3e3d71-e337-5336-a520-e841d3c79f70', 2, '64'),
('01621652-9ee0-5e34-9a6d-6712bfe7a478', 'cf3e3d71-e337-5336-a520-e841d3c79f70', 3, '81'),
('ac80ce2a-a6d8-5a49-afee-561cc363a0b3', '5179f6a0-0815-5b19-9097-bbb41862ca4d', 0, 'Only the project manager'),
('e245aea3-9de5-5741-b104-646a3e767999', '5179f6a0-0815-5b19-9097-bbb41862ca4d', 1, 'Anyone affected by or interested in the outcome'),
('6ebc3996-c370-5d42-a38f-1ff6b1dd6d79', '5179f6a0-0815-5b19-9097-bbb41862ca4d', 2, 'Only the funding body'),
('6057e90a-85ec-5c9c-b2f5-62a09b5bbf35', '5179f6a0-0815-5b19-9097-bbb41862ca4d', 3, 'Only the end user'),
('86017640-7666-57cc-a15c-7b1fa4b988c9', '8fe7a642-8e9b-560b-bdfb-8c368979db16', 0, 'Secret'),
('353eb240-207d-5318-9ef4-ca924fdc5e60', '8fe7a642-8e9b-560b-bdfb-8c368979db16', 1, 'Measurable'),
('56777afb-cf18-51aa-9479-63e61aa03494', '8fe7a642-8e9b-560b-bdfb-8c368979db16', 2, 'Temporary'),
('66c3a787-662a-5157-84b5-a1ac12bb519d', '8fe7a642-8e9b-560b-bdfb-8c368979db16', 3, 'Random'),
('35b856aa-578d-52fb-92b7-74c0f614f1f4', '109e39bc-d3a1-54aa-97fd-0c7474942d00', 0, 'Record past sales'),
('72a89f26-4394-5877-bffa-9c496c917e3e', '109e39bc-d3a1-54aa-97fd-0c7474942d00', 1, 'Plan and limit spending over a period'),
('7c393227-6b77-582d-9755-9c56189c8366', '109e39bc-d3a1-54aa-97fd-0c7474942d00', 2, 'Rank employees'),
('30330778-f287-57a8-a348-a86e2c9b0618', '109e39bc-d3a1-54aa-97fd-0c7474942d00', 3, 'Design products'),
('8cfe641a-c520-5d3d-8945-90867bf10be3', '0cf9cbe9-d2a2-5dfe-ad66-af6089f344ea', 0, 'Two products'),
('e39584cb-4b69-50c5-bda3-df3956b91526', '0cf9cbe9-d2a2-5dfe-ad66-af6089f344ea', 1, 'The costs of an option against its benefits'),
('e94ac62d-2b9f-54d4-ab8d-96b0437ebc20', '0cf9cbe9-d2a2-5dfe-ad66-af6089f344ea', 2, 'Two employees'),
('9b82e896-9615-5ee2-bb37-7c99e3aee370', '0cf9cbe9-d2a2-5dfe-ad66-af6089f344ea', 3, 'Past and future prices only'),
('5d8a9130-f9ee-58e3-967b-d0e170114f2e', 'c31dd132-3399-5f29-8973-a73a19a52649', 0, 'Replace the final product'),
('312f67b8-1623-561a-aa10-3ddad3aa3c61', 'c31dd132-3399-5f29-8973-a73a19a52649', 1, 'Test an approach on a small scale before full rollout'),
('b40cb2b7-004a-5d32-9710-3a724226d9e1', 'c31dd132-3399-5f29-8973-a73a19a52649', 2, 'Reduce staff'),
('2ed50b08-beb1-5b26-80d3-be18c1ae4a11', 'c31dd132-3399-5f29-8973-a73a19a52649', 3, 'Increase marketing'),
('8bcd6805-0fa4-51c4-97d2-7646a51a4c75', '91943ba3-f52f-537d-a78e-af7f2d7fa0d2', 0, 'Gaining one benefit by giving up another'),
('574df118-2fc7-58c7-8848-35d2e3a93581', '91943ba3-f52f-537d-a78e-af7f2d7fa0d2', 1, 'Winning every objective'),
('54d228f1-0ba2-545a-812e-e2461932aa71', '91943ba3-f52f-537d-a78e-af7f2d7fa0d2', 2, 'Ignoring constraints'),
('cd72d807-0118-5993-b209-3fbe09e4b7a6', '91943ba3-f52f-537d-a78e-af7f2d7fa0d2', 3, 'Repeating a decision'),
('62de78fc-06e7-5fb6-b163-93633a9fd4f5', 'eb2cff18-ef79-5124-b11e-2a82c9526e56', 0, 'Customer preference'),
('42103053-8ccc-5453-b5df-2627dec67b6e', 'eb2cff18-ef79-5124-b11e-2a82c9526e56', 1, 'A limited budget'),
('c893ee01-549e-5836-a2be-aded735eb9f7', 'eb2cff18-ef79-5124-b11e-2a82c9526e56', 2, 'A project''s name'),
('e985b24c-74c9-5a73-9552-8832daa96203', 'eb2cff18-ef79-5124-b11e-2a82c9526e56', 3, 'The weather forecast'),
('48d233f6-facc-5ad5-bc17-f5ff2a76edab', '05db01a5-501b-5b1f-b8a3-ccab5abc79bb', 0, 'Decisions are made only once'),
('bfb4faed-a7c9-5024-8fea-4be9bcb58b8d', '05db01a5-501b-5b1f-b8a3-ccab5abc79bb', 1, 'Results inform and adjust later decisions'),
('7297b815-eaf6-5011-a36a-48c84f5b6adf', '05db01a5-501b-5b1f-b8a3-ccab5abc79bb', 2, 'Nobody reviews progress'),
('16106ff1-388a-5d38-a461-2324e9f79e2e', '05db01a5-501b-5b1f-b8a3-ccab5abc79bb', 3, 'Costs are ignored'),
('17c86e1c-e25c-53df-96fa-1a85643f0ec4', 'd0293c13-7c0d-5d01-a25b-083098c3437b', 0, 'A minor task'),
('4473dde5-1ad4-5243-8db2-7c003a2c9816', 'd0293c13-7c0d-5d01-a25b-083098c3437b', 1, 'A significant checkpoint marking progress'),
('40d3a6ba-04d1-5bd4-905f-874cd9610896', 'd0293c13-7c0d-5d01-a25b-083098c3437b', 2, 'A type of expense'),
('c2801f19-37b0-5a8e-a934-d6fd27b4d322', 'd0293c13-7c0d-5d01-a25b-083098c3437b', 3, 'A staff role'),
('f7e10cd4-3929-5da5-9735-cd3a553f1479', '6eac2148-a2a5-512b-b7fb-32fe78fa66e5', 0, 'A guaranteed outcome'),
('5c831695-2181-5c42-9d9c-02156ce3ea22', '6eac2148-a2a5-512b-b7fb-32fe78fa66e5', 1, 'A possible future event that could affect objectives'),
('b60e6e71-cedb-5709-a964-4bc2eb467e93', '6eac2148-a2a5-512b-b7fb-32fe78fa66e5', 2, 'A completed task'),
('3346ae59-8d18-54cd-8a55-ed6843f6c533', '6eac2148-a2a5-512b-b7fb-32fe78fa66e5', 3, 'A cost already paid'),
('c77a20fd-c0c1-57cc-880b-a2c28237f903', 'c554fe26-3f6a-59e5-a25c-887f1672f1b1', 0, 'Doing everything once, perfectly'),
('c3309006-4782-5457-a1ce-2bb7df82446a', 'c554fe26-3f6a-59e5-a25c-887f1672f1b1', 1, 'Repeating cycles of work and improvement'),
('3de65d03-882c-527a-b123-46516ecb84ef', 'c554fe26-3f6a-59e5-a25c-887f1672f1b1', 2, 'Avoiding feedback'),
('68705b4f-bb39-582e-8244-42a50acbdbfe', 'c554fe26-3f6a-59e5-a25c-887f1672f1b1', 3, 'Ignoring deadlines'),
('fe1932c6-2224-59ff-995f-7333ae142254', 'd784a102-b1ed-5fea-86ce-c1f973a88bdc', 0, 'A key performance indicator'),
('57d76ed8-a7c9-545d-bef8-1802e7f20270', 'd784a102-b1ed-5fea-86ce-c1f973a88bdc', 1, 'A kind of password'),
('0398dbab-fc83-5b00-bfd9-0e65dd0bdbb5', 'd784a102-b1ed-5fea-86ce-c1f973a88bdc', 2, 'A programming language'),
('f2781241-85f5-5cc0-9d26-63b5a9e659dd', 'd784a102-b1ed-5fea-86ce-c1f973a88bdc', 3, 'A type of contract'),
('e2d8ea34-eff5-58d7-b7c9-b940d3fc23b0', '55e4a0c7-5cd0-5525-8e20-eaec7bb0aff0', 0, 'The fastest step in a process'),
('ba8f76aa-d2d9-58ea-acd2-5f24800cbe61', '55e4a0c7-5cd0-5525-8e20-eaec7bb0aff0', 1, 'The step that limits overall throughput'),
('8bb85b2a-0b95-5c5f-8864-4907a276d2b6', '55e4a0c7-5cd0-5525-8e20-eaec7bb0aff0', 2, 'A finished product'),
('f25549fd-139f-5db8-978a-f3eb0bb96aff', '55e4a0c7-5cd0-5525-8e20-eaec7bb0aff0', 3, 'A type of report'),
('23e2e5dc-400d-5790-9af9-ef271042fd25', 'c5a8dc0f-f329-5e7c-a84d-966b620ed575', 0, 'Maximising profit at any cost'),
('59add959-f914-549c-8689-2e08cdfec2ac', 'c5a8dc0f-f329-5e7c-a84d-966b620ed575', 1, 'Whether the solution harms or unfairly affects people'),
('f08b12ab-5127-55fa-a1c8-1e13b9c9c136', 'c5a8dc0f-f329-5e7c-a84d-966b620ed575', 2, 'Choosing the cheapest option'),
('1c879347-29ac-579e-8c00-84f5ead3ccfe', 'c5a8dc0f-f329-5e7c-a84d-966b620ed575', 3, 'Ignoring users'),
('734f2207-7898-5ff3-aea5-8d09951bc046', 'daad229d-7ea8-5567-9fbb-25b2f88cc0bf', 0, 'Can be maintained and continued over time'),
('dc757484-44bb-5a8e-9f26-cca23ead59a8', 'daad229d-7ea8-5567-9fbb-25b2f88cc0bf', 1, 'Is cheap to build once'),
('ad01aee5-75fe-5703-8e72-a0672cecdd10', 'daad229d-7ea8-5567-9fbb-25b2f88cc0bf', 2, 'Requires no resources'),
('aa7ad4ba-a585-5bcb-8243-2a13b31864b2', 'daad229d-7ea8-5567-9fbb-25b2f88cc0bf', 3, 'Is finished immediately'),
('b19afc21-4d01-5c2d-9d1e-7f05dc9729c1', 'f875e9fe-8359-54c6-85d5-73efa6928781', 0, 'Only handle the current load'),
('6b1f18bc-25a8-53ce-b368-cb762f25e9f7', 'f875e9fe-8359-54c6-85d5-73efa6928781', 1, 'Grow to handle more work without redesign'),
('436f8981-b33a-57d4-9184-78bacad842af', 'f875e9fe-8359-54c6-85d5-73efa6928781', 2, 'Be shrunk but not grown'),
('8d404da8-9882-5a43-99ab-63ae9c72b70f', 'f875e9fe-8359-54c6-85d5-73efa6928781', 3, 'Avoid measurement'),
('e622ce39-22cd-5418-8474-afc23486e4ed', '3a75f2e1-b423-50ce-8f96-ecc3109b4c79', 0, 'The main plan only'),
('293c3ebe-a66c-5ff6-924a-716b3986b2ac', '3a75f2e1-b423-50ce-8f96-ecc3109b4c79', 1, 'Unforeseen events that could disrupt the plan'),
('26a2c306-524f-56ed-8ddf-e51103d18795', '3a75f2e1-b423-50ce-8f96-ecc3109b4c79', 2, 'Routine daily tasks'),
('ff2bd101-2edf-5ec6-8a5d-01d13937421b', '3a75f2e1-b423-50ce-8f96-ecc3109b4c79', 3, 'Marketing campaigns'),
('fdd24d15-3592-5fa3-8bde-dad4a3d77363', 'f0611420-3f39-56ea-8cbf-613581e05dda', 0, 'A fully featured release'),
('0ea15010-8c71-518d-abe2-6a7fd9546f84', 'f0611420-3f39-56ea-8cbf-613581e05dda', 1, 'The smallest version that delivers core value and enables learning'),
('9c56ee69-7c59-5b06-a24d-be17a52b686b', 'f0611420-3f39-56ea-8cbf-613581e05dda', 2, 'A marketing brochure'),
('e16a2338-60e0-5984-8b0e-51ba24161728', 'f0611420-3f39-56ea-8cbf-613581e05dda', 3, 'A bug-free product'),
('0c3fbbf2-81ff-57eb-ab78-e92423b5fd1e', '5939780d-6f0e-55b4-8d83-423fedb38846', 0, 'The developer''s convenience'),
('12511a4b-336d-5405-9265-f7fa897c3bd2', '5939780d-6f0e-55b4-8d83-423fedb38846', 1, 'The needs and experience of end users'),
('3246f351-1054-5366-84db-394b2126c617', '5939780d-6f0e-55b4-8d83-423fedb38846', 2, 'The cheapest technology'),
('36dd2175-d295-5b80-81f8-96c57f9339f7', '5939780d-6f0e-55b4-8d83-423fedb38846', 3, 'The fastest build'),
('e5f1bbe6-288a-5bd6-baa1-74d44f16250b', '7547fb02-3ec6-5246-b73f-95b95a9b613d', 0, 'Delay the decision'),
('f8430085-1bdb-5e1f-bbd6-cb2581737b14', '7547fb02-3ec6-5246-b73f-95b95a9b613d', 1, 'Reduce uncertainty and support evidence-based choices'),
('33329650-5092-5693-bc53-386ea9f77289', '7547fb02-3ec6-5246-b73f-95b95a9b613d', 2, 'Avoid accountability'),
('bb0f82ce-4879-5452-973a-0405290ac375', '7547fb02-3ec6-5246-b73f-95b95a9b613d', 3, 'Increase cost'),
('16bf2853-577c-5daf-9dc3-b8758b2b766f', '7734fb16-8a0a-5859-897b-a8e27aeacc4f', 0, '99'),
('f975fe92-aaaa-5007-89c4-04b57a9ff917', '7734fb16-8a0a-5859-897b-a8e27aeacc4f', 1, '100'),
('d458848f-228e-5a9f-8944-19d9ac31fdf9', '7734fb16-8a0a-5859-897b-a8e27aeacc4f', 2, '101'),
('b8212d49-353f-5fc4-aa94-5990114f4777', '7734fb16-8a0a-5859-897b-a8e27aeacc4f', 3, '110'),
('47dcda77-3076-53a6-a14f-93f5a2a82530', 'ced78a5c-1e3e-5971-9157-968287ee3845', 0, '6 days'),
('e44aa3f5-68af-5940-b21d-94934b2e6dc8', 'ced78a5c-1e3e-5971-9157-968287ee3845', 1, '8 days'),
('adf403fe-8839-5e49-92e3-a9d2f4058ae4', 'ced78a5c-1e3e-5971-9157-968287ee3845', 2, '9 days'),
('fba9a386-5fdd-5850-bee9-8dc6a741ea50', 'ced78a5c-1e3e-5971-9157-968287ee3845', 3, '18 days'),
('59c65c80-e8f0-521b-82da-c12f638d6f34', '385ef2a6-efb5-53f8-8798-6b896c66f5ee', 0, '10,000'),
('6b336fd4-0894-5726-9400-1cb144425220', '385ef2a6-efb5-53f8-8798-6b896c66f5ee', 1, '20,000'),
('eaaf9735-f346-524f-8b8b-1194c3212067', '385ef2a6-efb5-53f8-8798-6b896c66f5ee', 2, '25,000'),
('6e97dde1-ee63-559c-bad8-6db17e1d9183', '385ef2a6-efb5-53f8-8798-6b896c66f5ee', 3, '30,000'),
('e254a0f6-ff04-5cb7-9f32-c683ad1b4638', '9056779b-2399-5a39-9b24-19d09d6307f3', 0, '12 minutes'),
('3b6314f5-ec2b-597e-8ba9-6d21e910098d', '9056779b-2399-5a39-9b24-19d09d6307f3', 1, '18 minutes'),
('5ee56c91-3174-5e61-876b-9866136e2356', '9056779b-2399-5a39-9b24-19d09d6307f3', 2, '20 minutes'),
('38844595-d482-5603-9feb-e2c5394ec7a1', '9056779b-2399-5a39-9b24-19d09d6307f3', 3, '24 minutes'),
('e31107ea-ec52-59ce-b1bb-583ca60b7341', 'e8466361-57bd-570a-a3ba-e2c6a0cddb98', 0, 'A at 5 months'),
('5954758e-46db-5edd-90f3-afa8a302db48', 'e8466361-57bd-570a-a3ba-e2c6a0cddb98', 1, 'B at about 6.7 months'),
('a9163fff-7d3c-53ac-8ce4-584378700a2b', 'e8466361-57bd-570a-a3ba-e2c6a0cddb98', 2, 'They are equal'),
('c864de7d-eed3-5176-afd9-918c1498ccf1', 'e8466361-57bd-570a-a3ba-e2c6a0cddb98', 3, 'Neither pays back'),
('55cdd06b-3f10-5d69-b1dd-daceff19dc1f', '4c62bb9d-1b9c-56c9-9103-b9937b0fe311', 0, 'Always choose the cheapest'),
('559010b8-9f9a-5019-93a9-df8e6c369be7', '4c62bb9d-1b9c-56c9-9103-b9937b0fe311', 1, 'Weighing cost savings against the value of faster delivery'),
('bcdac872-3c76-5ad1-a505-14c5b83003ca', '4c62bb9d-1b9c-56c9-9103-b9937b0fe311', 2, 'Always choose the fastest'),
('56dd4e2b-3ba9-5966-96b6-acb29e154cf8', '4c62bb9d-1b9c-56c9-9103-b9937b0fe311', 3, 'Ignoring both factors'),
('ec676c6e-eb6b-55d3-8ae1-49ec81118a20', '78db6772-0d58-5d0f-8533-1d3edbb4e707', 0, '20%'),
('92548713-1e3a-5961-8224-69bb7467d728', '78db6772-0d58-5d0f-8533-1d3edbb4e707', 1, '25%'),
('3bab9300-abcd-5e6f-8cad-5f12bee8dd05', '78db6772-0d58-5d0f-8533-1d3edbb4e707', 2, '33%'),
('47405330-ba6d-5aac-95b5-0fdb3aa8b1e5', '78db6772-0d58-5d0f-8533-1d3edbb4e707', 3, '40%'),
('831b521f-5930-54fb-95f5-8d00881119fd', '2c8229ff-0634-5764-bcd9-dfd2b6b1c29f', 0, '25'),
('a874abbc-3c65-514b-b763-ecd3172bb46e', '2c8229ff-0634-5764-bcd9-dfd2b6b1c29f', 1, '50'),
('cc3dd14f-93e6-54cb-90d2-a791602be821', '2c8229ff-0634-5764-bcd9-dfd2b6b1c29f', 2, '75'),
('c32a039d-8b28-54e4-8318-af56b729d362', '2c8229ff-0634-5764-bcd9-dfd2b6b1c29f', 3, '100'),
('92712478-3d49-5bdf-84ce-f777b201c6dd', '7c2b1396-f1a5-5ff3-880b-367ca6154891', 0, 'Low impact, high effort'),
('d35bfde8-8219-5843-b31f-b4a7a0269d60', '7c2b1396-f1a5-5ff3-880b-367ca6154891', 1, 'High impact, low effort'),
('3a4896b6-d686-502e-a751-d340f74ff16d', '7c2b1396-f1a5-5ff3-880b-367ca6154891', 2, 'Low impact, low effort'),
('ebb80eb4-2acf-52c5-b68b-836efafd1099', '7c2b1396-f1a5-5ff3-880b-367ca6154891', 3, 'High impact, high effort'),
('20127dd2-1f5f-58c5-a1f6-c512390da8cd', 'c79cbcbc-7e30-555c-afdf-68e222eb2c8f', 0, '88'),
('62f922a2-f41b-5f70-a7e8-3022c46b1557', 'c79cbcbc-7e30-555c-afdf-68e222eb2c8f', 1, '90'),
('db18406e-4db6-5360-bb27-30b1e9334305', 'c79cbcbc-7e30-555c-afdf-68e222eb2c8f', 2, '92'),
('9313e636-3be1-5f09-bc14-022db9af0506', 'c79cbcbc-7e30-555c-afdf-68e222eb2c8f', 3, '110'),
('d1a12256-183d-5e64-ac68-dbe51cc36340', 'ea0f83c8-ac16-5fb0-8b4b-76091299da5c', 0, '1,100'),
('8f962038-2f68-5b81-8b2a-b6e2cd8450ff', 'ea0f83c8-ac16-5fb0-8b4b-76091299da5c', 1, '1,200'),
('67b8e671-ccc1-5fca-9f6c-cade55a69ca3', 'ea0f83c8-ac16-5fb0-8b4b-76091299da5c', 2, '1,210'),
('12d75d8f-a255-5a8f-9773-6161a96b3b87', 'ea0f83c8-ac16-5fb0-8b4b-76091299da5c', 3, '1,220'),
('6837eb72-1b35-5d79-abe6-6d22961f60f1', 'bb6a6d14-6381-5a9c-aae6-86618944afa5', 0, '200'),
('dc0785cc-932d-56ac-b347-3ecb7fbf1f74', 'bb6a6d14-6381-5a9c-aae6-86618944afa5', 1, '400'),
('4a39e9d3-278d-524b-80c0-326a0c865af9', 'bb6a6d14-6381-5a9c-aae6-86618944afa5', 2, '500'),
('45b67835-6f04-57f9-89c5-77ea18de9cff', 'bb6a6d14-6381-5a9c-aae6-86618944afa5', 3, '1000'),
('6094bffa-51b9-5681-8f21-079e4b7a53b4', 'c9473d97-a177-5038-b0db-e11f56600357', 0, 'The project is ahead of schedule'),
('0da13a24-97fb-5deb-8c3d-da540d166873', 'c9473d97-a177-5038-b0db-e11f56600357', 1, 'The project is behind schedule and needs corrective action'),
('b7b62627-ce12-5e28-a9dc-e4dbf64757f5', 'c9473d97-a177-5038-b0db-e11f56600357', 2, 'The project is exactly on schedule'),
('3002a727-eeac-54cd-8ab2-ea6a22cdcef3', 'c9473d97-a177-5038-b0db-e11f56600357', 3, 'Progress cannot be compared with time'),
('62c844ba-6ca0-5bb2-9990-d2218ed21e3b', 'ccf604e2-08cb-5282-a4d7-fdbde93b91d3', 0, 'Year 2'),
('cf4d51de-73f4-5dd8-a5e3-45b42d63d852', 'ccf604e2-08cb-5282-a4d7-fdbde93b91d3', 1, 'Year 3'),
('f3940578-0227-5183-a634-65dd72808325', 'ccf604e2-08cb-5282-a4d7-fdbde93b91d3', 2, 'Year 4'),
('6958f927-314a-52fd-b25b-96f6481776fb', 'ccf604e2-08cb-5282-a4d7-fdbde93b91d3', 3, 'Never'),
('c2dade48-4f40-5ab9-9d0d-7929c916ed1b', 'eba6bad8-f6e8-5746-8a2f-e216b3d566e6', 0, 'P with 6.0'),
('9cfd05b0-eb84-5b65-a1e7-ccfce6ec17f0', 'eba6bad8-f6e8-5746-8a2f-e216b3d566e6', 1, 'Q with 6.5'),
('f5d11b01-cbad-5a4c-8df0-7c593ffa544b', 'eba6bad8-f6e8-5746-8a2f-e216b3d566e6', 2, 'R with 6.5'),
('43f69d6f-8549-5759-8d9d-4ece9e9ee8b0', 'eba6bad8-f6e8-5746-8a2f-e216b3d566e6', 3, 'All tie'),
('1425ae15-ec0d-5f27-a845-15827d299387', 'c771ceac-c7af-5f5d-b546-bcbfea9fa128', 0, 'First come, first served only'),
('0cb21175-cf55-56a1-bb34-bea775b10e88', 'c771ceac-c7af-5f5d-b546-bcbfea9fa128', 1, 'Random allocation or an explicit, pre-agreed fair rule'),
('36bfca29-e451-5084-a998-40269fe4e594', 'c771ceac-c7af-5f5d-b546-bcbfea9fa128', 2, 'Allocation to the wealthier patient'),
('a79a5ce7-6c0b-5a35-8272-4185a81463f2', 'c771ceac-c7af-5f5d-b546-bcbfea9fa128', 3, 'Allocation to the younger patient without justification'),
('e9214533-3eb4-5bff-bb6e-7ccbbaeeb7c4', 'a3a4b2ce-91b9-5b60-bb6a-f2e64af54b70', 0, 'Slow development'),
('97a45150-e88e-56a4-ba57-982ce3c01c74', 'a3a4b2ce-91b9-5b60-bb6a-f2e64af54b70', 1, 'Preserve knowledge and enable others to use or maintain it'),
('96e91f78-e4a3-512b-8b6a-5a612edb6c5e', 'a3a4b2ce-91b9-5b60-bb6a-f2e64af54b70', 2, 'Hide design decisions'),
('15db184c-1b57-5daf-a2af-e967b285f6a3', 'a3a4b2ce-91b9-5b60-bb6a-f2e64af54b70', 3, 'Replace testing'),
('f064437e-dd67-5688-889d-1be8da5bcba0', 'b8798045-b319-5ae6-b038-d2becf6f27a1', 0, 'Only source code'),
('d66b94db-cc77-57c6-94c9-f5918406494d', 'b8798045-b319-5ae6-b038-d2becf6f27a1', 1, 'Purpose, setup and usage instructions'),
('62718322-8ab2-5199-9384-5e44f201df7c', 'b8798045-b319-5ae6-b038-d2becf6f27a1', 2, 'Private credentials'),
('8a98956d-a12f-511d-ba16-18348f294791', 'b8798045-b319-5ae6-b038-d2becf6f27a1', 3, 'The company''s financials'),
('a3cacc1b-28e1-51f7-ada6-fede1aee6be3', '839e2bb8-fd23-5440-90a8-c7d1b95c2fa0', 0, 'How to call functions and their expected inputs and outputs'),
('cfc5a6d1-ba30-51ed-acb8-e4070d51e491', '839e2bb8-fd23-5440-90a8-c7d1b95c2fa0', 1, 'Only the database schema'),
('88da6037-7c97-5c2c-aa25-1f392951f503', '839e2bb8-fd23-5440-90a8-c7d1b95c2fa0', 2, 'Only the UI'),
('b30fea81-b41a-5e5e-b0b6-09e1028b6056', '839e2bb8-fd23-5440-90a8-c7d1b95c2fa0', 3, 'Only the test plan'),
('123d3361-4903-5559-a0a5-342535a9167b', '05d91c17-63c8-5fee-9df0-c972628d4711', 0, 'Only the current version'),
('6b303319-932c-5073-a8a6-aee3b757dbc6', '05d91c17-63c8-5fee-9df0-c972628d4711', 1, 'What changed between versions and when'),
('4a38f529-4f74-547d-b47f-42f27dd2630c', '05d91c17-63c8-5fee-9df0-c972628d4711', 2, 'Only the developer names'),
('89000fff-cea7-5c3e-9744-2bac019062a7', '05d91c17-63c8-5fee-9df0-c972628d4711', 3, 'Only the bugs'),
('02321bd2-d5da-5625-b3d3-11b9123420df', 'db3ece37-5368-5e80-b6f4-5df13cff91ac', 0, 'What each line literally does'),
('efaa8938-f309-599c-a7ae-a8c89b1a9a98', 'db3ece37-5368-5e80-b6f4-5df13cff91ac', 1, 'Why the code does it, especially non-obvious intent'),
('002edd2c-a337-5dc5-9c13-7b616dfa4848', 'db3ece37-5368-5e80-b6f4-5df13cff91ac', 2, 'How to compile it'),
('a389fc50-e09d-56ef-819e-19711c003e48', 'db3ece37-5368-5e80-b6f4-5df13cff91ac', 3, 'The team''s holiday schedule'),
('440d0210-a668-5572-a024-9d23d418de58', '7c447c4a-bb23-5849-8b21-4c5eed1e3eea', 0, 'Every word spoken'),
('2d8d9583-03eb-5ad8-93b1-b82391ae6118', '7c447c4a-bb23-5849-8b21-4c5eed1e3eea', 1, 'Key decisions, action items and owners'),
('ec78390a-9cea-52d2-9936-0a48eb9e128b', '7c447c4a-bb23-5849-8b21-4c5eed1e3eea', 2, 'Only the agenda'),
('301288ca-4e76-5f1f-96e8-3a8b40a5778e', '7c447c4a-bb23-5849-8b21-4c5eed1e3eea', 3, 'The attendees'' salaries'),
('fbfe101f-a473-5969-b003-9706b5fd9462', '32cf5387-296a-5dd5-a68e-6bfaae65a03b', 0, 'Only the reporter''s opinion'),
('1a4e238d-7beb-59e0-acf6-761a635ec819', '32cf5387-296a-5dd5-a68e-6bfaae65a03b', 1, 'Steps to reproduce, expected and actual behaviour'),
('1c8ab6eb-43c6-55b0-9f9c-4e14d9f700d8', '32cf5387-296a-5dd5-a68e-6bfaae65a03b', 2, 'Only a screenshot'),
('8576f112-ca1b-5e6c-94fc-b33058a3872f', '32cf5387-296a-5dd5-a68e-6bfaae65a03b', 3, 'Only the developer responsible'),
('9bf35f1a-0a3c-5d64-ada4-f5d28752fd31', '8c4be068-2512-5e89-aa3d-e5505fc61e96', 0, 'Planning a reply while the other speaks'),
('d5edb32c-72a9-59d3-acb5-1c7244e80682', '8c4be068-2512-5e89-aa3d-e5505fc61e96', 1, 'Attending fully and confirming understanding'),
('abb40a54-c5c4-5c49-89bb-5daaf27d15b0', '8c4be068-2512-5e89-aa3d-e5505fc61e96', 2, 'Interrupting to correct'),
('6320a032-b8a9-5da9-9124-977de7cb6bc4', '8c4be068-2512-5e89-aa3d-e5505fc61e96', 3, 'Ignoring details'),
('ba26cdf0-ed24-5bc8-abf3-08a35c48903b', '54be7c4a-6f21-5540-95d3-bdc5559f2cb4', 0, 'Only the file names'),
('041acd64-4032-509e-8000-bf5d31ca7d64', '54be7c4a-6f21-5540-95d3-bdc5559f2cb4', 1, 'What changed and why, concisely'),
('d92e84a9-faa1-56ab-bb85-615cbe703b12', '54be7c4a-6f21-5540-95d3-bdc5559f2cb4', 2, 'The developer''s mood'),
('56dcf844-4a15-5e6c-ba0f-e667fa218331', '54be7c4a-6f21-5540-95d3-bdc5559f2cb4', 3, 'The entire diff'),
('2ae140b0-f6af-51fb-9174-2d1553466bca', '6521c4f0-1e4f-5fa3-9292-8742e957f5f3', 0, 'Looks professional'),
('faca74e4-f226-50ca-9676-ce711c054001', '6521c4f0-1e4f-5fa3-9292-8742e957f5f3', 1, 'Shows relationships that are hard to express in prose'),
('e94cbd19-b05f-502e-b942-bdb7a2013e4e', '6521c4f0-1e4f-5fa3-9292-8742e957f5f3', 2, 'Replaces all text'),
('263e9edd-24a6-5ea0-beb1-a3d02afb242b', '6521c4f0-1e4f-5fa3-9292-8742e957f5f3', 3, 'Increases file size'),
('63ce7684-1d90-5380-a246-2cbfcb23c2e5', 'ff3b4592-a273-5dd4-897a-cc25ba217c5e', 0, 'Counting readers'),
('bf753ebb-58c6-5d08-af4d-9cc7022a10d9', 'ff3b4592-a273-5dd4-897a-cc25ba217c5e', 1, 'Adjusting content and depth to the readers'' knowledge'),
('d9ce291e-d727-5ae7-a842-15abbd32c9d0', 'ff3b4592-a273-5dd4-897a-cc25ba217c5e', 2, 'Choosing a font'),
('f05839f2-06ae-55a7-9310-4cd7fa75c8e7', 'ff3b4592-a273-5dd4-897a-cc25ba217c5e', 3, 'Hiding the purpose'),
('e1efac5f-be90-57f8-be73-cb20b8327dd1', '883fae19-95c8-5f76-aad9-506b40a96262', 0, 'Notable changes per release'),
('750c15da-4037-5356-a7eb-31f50a87b7ef', '883fae19-95c8-5f76-aad9-506b40a96262', 1, 'The team roster'),
('977305db-8839-5ad1-8574-328f2bd59189', '883fae19-95c8-5f76-aad9-506b40a96262', 2, 'Customer complaints'),
('e9b824fa-5c1d-5a48-a6be-f0d5749c8177', '883fae19-95c8-5f76-aad9-506b40a96262', 3, 'The budget'),
('bbfacf5f-21ea-50d9-9018-e06aa2095623', 'c5af9450-d24d-5d6d-abf5-9245c360172b', 0, '"The app is broken again."'),
('5c63ddf5-2f13-5393-ac52-d4c0824130e8', 'c5af9450-d24d-5d6d-abf5-9245c360172b', 1, '"On Android 12, tapping Save on the profile screen shows a blank page; expected: success message."'),
('4acdbc0d-697a-52dd-a019-0aed01b8b8ff', 'c5af9450-d24d-5d6d-abf5-9245c360172b', 2, '"Fix this ASAP."'),
('8270817d-d910-5cf0-a46e-936bf70691e2', 'c5af9450-d24d-5d6d-abf5-9245c360172b', 3, '"Someone should look into this."'),
('935358bc-8da7-5b8c-8eec-67c48b5fff28', 'dbd1f554-b8b1-52df-a8ba-ad9c0a3a5660', 0, '"fix"'),
('7d37577e-7648-5e6e-b598-d065e067617c', 'dbd1f554-b8b1-52df-a8ba-ad9c0a3a5660', 1, '"changes"'),
('5c6bd2e0-c373-56d5-b3d8-60bdaaa38cf6', 'dbd1f554-b8b1-52df-a8ba-ad9c0a3a5660', 2, '"Fix null check in login to prevent crash on empty email"'),
('5fe4597c-5bca-5d47-a9c6-e71242f5c305', 'dbd1f554-b8b1-52df-a8ba-ad9c0a3a5660', 3, '"asdf"'),
('9ee2c589-6d6b-51f6-9686-27b3aabcfeda', 'b01313ab-7371-52cb-8230-b7ba7d0366cc', 0, 'Assumptions are always true'),
('3d51b7ea-b98f-5ab6-9627-d5d98aa09459', 'b01313ab-7371-52cb-8230-b7ba7d0366cc', 1, 'Readers can challenge them before they cause failures'),
('e95698d3-a8e4-5afe-ae54-8ab58dec5ec9', 'b01313ab-7371-52cb-8230-b7ba7d0366cc', 2, 'It fills space'),
('899f2579-daab-5334-b084-b2f3cbf1877b', 'b01313ab-7371-52cb-8230-b7ba7d0366cc', 3, 'It replaces testing'),
('700d6020-2211-5e8d-a268-5ccb16d7bf47', '55597857-4438-57f3-8ab1-a2da20a316fd', 0, 'Pie chart'),
('7a9ba53c-4c01-5269-bc3f-0d86bb184704', '55597857-4438-57f3-8ab1-a2da20a316fd', 1, 'Line chart'),
('a4b872cc-67d1-51bf-8e90-58300146529b', '55597857-4438-57f3-8ab1-a2da20a316fd', 2, 'Scatter plot of unrelated data'),
('7bd37b81-c067-5475-879a-3d47b9a53791', '55597857-4438-57f3-8ab1-a2da20a316fd', 3, 'Table of raw text'),
('4b7f34af-68f0-51fc-9a21-dc3d3355c93e', 'f9d41b3b-fbce-58b0-aa8a-f0cec00a9bd0', 0, '"This is wrong."'),
('ca733dc3-767e-5a55-8826-5095353730fa', 'f9d41b3b-fbce-58b0-aa8a-f0cec00a9bd0', 1, '"This loop skips the last item because the condition uses < instead of <=; consider changing it."'),
('e2679b6b-2bf3-5d45-893b-eb95f909539d', 'f9d41b3b-fbce-58b0-aa8a-f0cec00a9bd0', 2, '"Rewrite everything."'),
('7ce203ca-48f1-51ea-87bc-83b09422f1bf', 'f9d41b3b-fbce-58b0-aa8a-f0cec00a9bd0', 3, '"I don''t like it."'),
('d90ba4f9-d9a3-55bf-b80a-4480a83b0bd6', '306d9a7d-8463-560b-8724-f51b12a9298b', 0, 'Only the final code'),
('ec23fbba-7bc0-5372-90ff-181d4cc21b85', '306d9a7d-8463-560b-8724-f51b12a9298b', 1, 'Problem statement, constraints, options considered and the chosen approach'),
('2ddd1287-9911-57ed-9506-c66e65a7540b', '306d9a7d-8463-560b-8724-f51b12a9298b', 2, 'Only a logo'),
('0aafd627-c058-50e6-8a46-19cf2115c38b', '306d9a7d-8463-560b-8724-f51b12a9298b', 3, 'Only the schedule'),
('2efe5aee-2f45-5add-8cd5-7da92af68227', 'bab8e84a-afbc-50e5-877c-5854ef3f498b', 0, 'Never'),
('c25ca6c9-3ed8-51e4-94a6-f78f90ef4040', 'bab8e84a-afbc-50e5-877c-5854ef3f498b', 1, 'When a subtle constraint or safety rule needs full explanation'),
('6800f4eb-bd80-5aa1-9ea3-b346bef1b395', 'bab8e84a-afbc-50e5-877c-5854ef3f498b', 2, 'Only for marketing'),
('7e8e80b7-9db2-5658-bedb-07ce79dadd4c', 'bab8e84a-afbc-50e5-877c-5854ef3f498b', 3, 'When the reader is busy'),
('fc6e25f6-9702-55ec-b82b-8b228203f264', '1a709d75-7539-56c9-90f6-7fca17090145', 0, 'It is fixed immediately'),
('5d95cce5-2aee-5fd9-803b-c97c0b0203c2', '1a709d75-7539-56c9-90f6-7fca17090145', 1, 'Developers must spend time reproducing and clarifying before any fix'),
('56383a87-26dc-535b-9db3-e6d37878ef5f', '1a709d75-7539-56c9-90f6-7fca17090145', 2, 'It is closed as invalid'),
('268ee12e-2a05-534d-86a3-2495ef14889d', '1a709d75-7539-56c9-90f6-7fca17090145', 3, 'It becomes a feature request'),
('e5bd36e5-f5de-5ccb-a24d-b68a363b693b', '3ee3f264-f2ab-57b2-a8af-3364ffa9e6d6', 0, 'Writing more documentation once'),
('408e2fc1-6c9e-5e49-8ebc-5056251cce80', '3ee3f264-f2ab-57b2-a8af-3364ffa9e6d6', 1, 'Keeping docs close to the code and reviewing them with each change'),
('90701bab-faff-5cb6-a1ee-a36495f12e5c', '3ee3f264-f2ab-57b2-a8af-3364ffa9e6d6', 2, 'Removing all documentation'),
('6e431270-e0e2-59b5-8b05-cd87b515e0ab', '3ee3f264-f2ab-57b2-a8af-3364ffa9e6d6', 3, 'Relying on memory'),
('a4b7b2e5-6453-553c-867d-d094a76dd002', '6e19322d-f84f-5abc-99e5-665871f8bac4', 0, 'List raw code changes'),
('250d8bd1-9c63-58fc-a2da-a51c6196f3d3', '6e19322d-f84f-5abc-99e5-665871f8bac4', 1, 'State the risk of shipping the vulnerability and the cost of a breach versus the delay'),
('e663924b-98f4-5861-8c10-bb32c2966fa8', '6e19322d-f84f-5abc-99e5-665871f8bac4', 2, 'Say "trust me"'),
('16db9ffa-aced-53af-ad2f-dfcbf6e682bb', '6e19322d-f84f-5abc-99e5-665871f8bac4', 3, 'Blame the developers'),
('fac65c5c-201e-55e4-9399-9a525115aa9e', '44f98f8b-388b-5b94-b859-28d0681b0945', 0, 'Decimal digits only'),
('3977dfea-f8d3-5a34-88d6-1c1d0b849ab5', '44f98f8b-388b-5b94-b859-28d0681b0945', 1, 'Binary digits (bits)'),
('fafaa0b1-fb4d-56c6-addf-8ebc9f22cacf', '44f98f8b-388b-5b94-b859-28d0681b0945', 2, 'Roman numerals'),
('168b8029-d633-5ffe-ba8e-a0f41a2a5f39', '44f98f8b-388b-5b94-b859-28d0681b0945', 3, 'Letters only'),
('f2eabba7-f5c5-594f-b300-f1db6cf7bc90', 'cdcd087b-4074-5957-8aa8-dabdaff88349', 0, '4'),
('16e4e393-b8c4-5a13-b503-8f0e2082aced', 'cdcd087b-4074-5957-8aa8-dabdaff88349', 1, '8'),
('99f453eb-3436-5712-a762-1dc08fb26843', 'cdcd087b-4074-5957-8aa8-dabdaff88349', 2, '16'),
('51670efa-103d-54b9-add3-63d8b46b6480', 'cdcd087b-4074-5957-8aa8-dabdaff88349', 3, '32'),
('c15853a7-4265-5ef3-8637-63004adf2e8b', '190d569e-0c2c-5493-9784-996c91674e0d', 0, 'A compression algorithm'),
('336c7eba-bb33-511e-8691-d4a0e66622de', '190d569e-0c2c-5493-9784-996c91674e0d', 1, 'A character encoding mapping characters to numbers'),
('6650e253-d1c1-555a-be0d-b742b2dcb58f', '190d569e-0c2c-5493-9784-996c91674e0d', 2, 'A network protocol'),
('2972c7ee-26a8-5bcb-ac2b-a927e5d02325', '190d569e-0c2c-5493-9784-996c91674e0d', 3, 'A database model'),
('d3863304-44ea-5baf-9645-f729e2696473', '59a48b3f-a59a-5040-8461-daaff60cdd14', 0, 'Storing everything as text'),
('36849544-0c47-549d-ac3e-a4e411faede0', '59a48b3f-a59a-5040-8461-daaff60cdd14', 1, 'Hiding implementation detail behind a simpler interface'),
('241638cc-a230-56d7-9a9f-d1eaa1ee3e24', '59a48b3f-a59a-5040-8461-daaff60cdd14', 2, 'Removing all data'),
('b9113aca-32c3-565e-ab5a-2f295c7339d7', '59a48b3f-a59a-5040-8461-daaff60cdd14', 3, 'Compressing files'),
('7620e1c9-efa0-5d4a-b3ec-e331e9d1601d', 'e0d32175-93c3-5112-ba40-0911ec634e9d', 0, '8'),
('a9773e54-c2fa-53c9-8143-55561e62011d', 'e0d32175-93c3-5112-ba40-0911ec634e9d', 1, '16'),
('94380e3d-0e12-555f-a009-4b1893a1dd02', 'e0d32175-93c3-5112-ba40-0911ec634e9d', 2, '64'),
('444d8e98-4a1a-5f15-9153-0d5b725b648c', 'e0d32175-93c3-5112-ba40-0911ec634e9d', 3, '256')
ON CONFLICT (id) DO UPDATE SET
  option_text = EXCLUDED.option_text;

INSERT INTO question_options (id, question_id, option_order, option_text)
VALUES
('1cb8d832-7193-5dcc-8045-f29295f06a85', 'aae46aa4-74eb-5e7d-aa18-7940e851a608', 0, '2'),
('5c74a891-7e62-5bb5-a6f4-2e2f1c411853', 'aae46aa4-74eb-5e7d-aa18-7940e851a608', 1, '8'),
('dcf99d0a-4dc7-5dc0-a64c-c0b8202e099c', 'aae46aa4-74eb-5e7d-aa18-7940e851a608', 2, '10'),
('dc579949-dc58-5734-bb5d-d8586ad6a7d6', 'aae46aa4-74eb-5e7d-aa18-7940e851a608', 3, '16'),
('c1fa4570-5220-5572-9301-91ada3d1900c', '157fcfa8-262a-536d-8236-dcb7d1b7bc20', 0, 'The colour of the output'),
('927bf74f-3dac-5dd4-a95d-0b8ba768a925', '157fcfa8-262a-536d-8236-dcb7d1b7bc20', 1, 'The kind of values a variable can hold and the operations allowed'),
('08d56ab8-87b2-594e-81d8-9b0ac62f0cf6', '157fcfa8-262a-536d-8236-dcb7d1b7bc20', 2, 'The file name'),
('30cc0855-1566-595a-8585-97a15b9c5d2e', '157fcfa8-262a-536d-8236-dcb7d1b7bc20', 3, 'The programmer''s name'),
('dee88a50-35fb-5c98-900f-797cf6ca6e74', '9dc946fc-42ab-529a-b34e-641d2fa7f667', 0, 'The meaning of the data'),
('d10e6ed1-010f-5062-b58c-22cf132b7f11', '9dc946fc-42ab-529a-b34e-641d2fa7f667', 1, 'The number of bits needed to represent the data'),
('7ebc6f87-4bbe-525e-abc1-e60d027d9993', '9dc946fc-42ab-529a-b34e-641d2fa7f667', 2, 'The accuracy of the hardware'),
('2b6fba2c-7a9f-59ac-bb50-b5d8f7cd20ea', '9dc946fc-42ab-529a-b34e-641d2fa7f667', 3, 'The number of files'),
('cbec4730-22ff-51b0-9b8c-cf3c2fe03772', '5ed80919-2854-5ec7-ab1f-639c42b8f850', 0, '4'),
('4311b741-9c4b-53f2-ab2b-6cd772e6280e', '5ed80919-2854-5ec7-ab1f-639c42b8f850', 1, '8'),
('fb6bc880-e4f0-551e-ab7e-5bef2745945c', '5ed80919-2854-5ec7-ab1f-639c42b8f850', 2, '16'),
('8badbcf7-1255-5159-8f8a-2753b42c13e6', '5ed80919-2854-5ec7-ab1f-639c42b8f850', 3, '32'),
('017c9507-d497-596e-8e3b-3380ed8acb73', '81002caa-0600-567e-8f1a-0b57537d45fa', 0, '9'),
('091a2569-03f0-5f0a-90cb-16c6d03caf76', '81002caa-0600-567e-8f1a-0b57537d45fa', 1, '11'),
('3ff391e1-1504-5b43-9947-71b85265fa68', '81002caa-0600-567e-8f1a-0b57537d45fa', 2, '13'),
('e1ad60b4-36b4-5b4f-afd0-3c870f17bcae', '81002caa-0600-567e-8f1a-0b57537d45fa', 3, '15'),
('1bdbcb46-1421-5dde-ad69-2c0fab6dc323', '60e3dd62-0f7e-52e2-8859-b73a9c26f538', 0, '15'),
('29ff5f15-5d2d-5a71-b32a-60f4f38f238b', '60e3dd62-0f7e-52e2-8859-b73a9c26f538', 1, '16'),
('694534ed-a480-5564-bf3c-193ea383575f', '60e3dd62-0f7e-52e2-8859-b73a9c26f538', 2, '255'),
('c4be3e65-293d-594b-b264-4cc690a22796', '60e3dd62-0f7e-52e2-8859-b73a9c26f538', 3, '256'),
('3e611e2e-1f3b-56ca-8a85-718440187b8a', '8c05ab4f-c294-52f8-8c14-f505102981c9', 0, '125'),
('b0693fea-101c-53f7-a7af-25d083502221', '8c05ab4f-c294-52f8-8c14-f505102981c9', 1, '1000'),
('7c431f75-44b9-51fe-934b-86d613578275', '8c05ab4f-c294-52f8-8c14-f505102981c9', 2, '8000'),
('53c251af-81ec-5cc2-915b-d376cc10cf3b', '8c05ab4f-c294-52f8-8c14-f505102981c9', 3, '1024'),
('83d9892e-367a-5597-b115-ece5264d7857', 'e38f81d7-3697-5a4d-91be-d39a56e6ac13', 0, 'The interface hides too much'),
('9c38bd28-0b78-54f1-877d-e5482342f52d', 'e38f81d7-3697-5a4d-91be-d39a56e6ac13', 1, 'Implementation detail shows through and affects the user of the abstraction'),
('914b96af-90e7-5536-aec4-fe58d41e0760', 'e38f81d7-3697-5a4d-91be-d39a56e6ac13', 2, 'The program leaks memory'),
('bf3210d7-dec3-599e-a3f6-cc24b5ce255a', 'e38f81d7-3697-5a4d-91be-d39a56e6ac13', 3, 'Data is compressed'),
('f2c9e5f4-ad59-51a7-8c50-d8f7ae6a8167', '35db8ed2-d196-57a1-aa01-a735f11406e2', 0, '22'),
('2c842a2e-fe45-56ff-9734-b6f25a5c387a', '35db8ed2-d196-57a1-aa01-a735f11406e2', 1, '24'),
('4106d33e-57bb-51ea-9f5b-83de0c0e864a', '35db8ed2-d196-57a1-aa01-a735f11406e2', 2, '26'),
('d90e804c-0db2-5324-aa72-94187d325954', '35db8ed2-d196-57a1-aa01-a735f11406e2', 3, '28'),
('47eb175d-2aa8-5d1e-8d93-25d80800785c', 'd67782db-84c4-50bd-b823-867b2c07b503', 0, '2000'),
('9235b480-ebc9-536a-a518-1ed71bec1272', 'd67782db-84c4-50bd-b823-867b2c07b503', 1, '2024'),
('06e219cb-f7ad-5584-91ed-177ce6343ca3', 'd67782db-84c4-50bd-b823-867b2c07b503', 2, '2048'),
('d419eca4-7bb9-530d-a7ee-a47875a79c71', 'd67782db-84c4-50bd-b823-867b2c07b503', 3, '4096'),
('a58ad731-10ea-5d72-be14-26cdc381d7ef', 'c41fb44f-afc3-5291-b82b-8212d9c9a650', 0, 'O(1)'),
('5abe87da-128f-5c41-9135-b020e065ec81', 'c41fb44f-afc3-5291-b82b-8212d9c9a650', 1, 'O(log n)'),
('d57ab7b1-bd8b-54a0-8c84-135490674c1e', 'c41fb44f-afc3-5291-b82b-8212d9c9a650', 2, 'O(n)'),
('9813cf35-6962-5fdb-8089-cfa853963d32', 'c41fb44f-afc3-5291-b82b-8212d9c9a650', 3, 'O(n²)'),
('1af1473e-33f9-5e7f-adb0-f8f47543a098', 'c32a1e08-be9a-50c8-98c8-a05c2da731bd', 0, '15'),
('defcd441-b33e-5f56-8702-6a6ced8068f9', 'c32a1e08-be9a-50c8-98c8-a05c2da731bd', 1, '20'),
('be39a48a-2ff1-58c2-a606-4fc6e061d4ca', 'c32a1e08-be9a-50c8-98c8-a05c2da731bd', 2, '30'),
('fec9c552-c76d-5e27-b9ee-252738af4a0b', 'c32a1e08-be9a-50c8-98c8-a05c2da731bd', 3, '45'),
('7b9b9a5f-09d6-542d-ad68-037348549b2a', '60cc8a45-a058-5b65-80d2-f371ef5fb83b', 0, '10 and 15'),
('25fe14b6-9d82-54ff-bd5b-0e20c135a91a', '60cc8a45-a058-5b65-80d2-f371ef5fb83b', 1, '12 and 13'),
('55ed2ef1-5607-5dda-a19b-19d1a8ef09fc', '60cc8a45-a058-5b65-80d2-f371ef5fb83b', 2, '8 and 17'),
('7c11b99c-b96d-54f2-811b-0be9a30c592a', '60cc8a45-a058-5b65-80d2-f371ef5fb83b', 3, '5 and 20'),
('4f45ceac-e106-56cc-a969-9c3863626773', 'e74935a0-cecc-54ae-ba14-8a66cd0b574d', 0, '5'),
('1d9115f0-f069-50c3-90ed-44c3da1615bc', 'e74935a0-cecc-54ae-ba14-8a66cd0b574d', 1, '6'),
('29668d70-a1f8-5754-8677-8c717a9ead01', 'e74935a0-cecc-54ae-ba14-8a66cd0b574d', 2, '7'),
('5fdf7d05-1e81-5528-b3a1-41ce5e408324', 'e74935a0-cecc-54ae-ba14-8a66cd0b574d', 3, '8'),
('fcea59a9-b843-5fc7-908d-0585b7be8e7e', '2cad1b6a-6bad-5c67-a04b-20f155c73b7b', 0, '20%'),
('0715bd08-a45c-5a76-ad08-c84157c62203', '2cad1b6a-6bad-5c67-a04b-20f155c73b7b', 1, '25%'),
('665875ff-81bf-5019-9b38-669e1a1ed75b', '2cad1b6a-6bad-5c67-a04b-20f155c73b7b', 2, '40%'),
('594b5333-bc83-5a21-8dd3-5d492a754e25', '2cad1b6a-6bad-5c67-a04b-20f155c73b7b', 3, '50%'),
('db953648-145f-538c-bda0-af8a74aae2e3', '36ab7d53-1295-5e09-a32e-c6ca083685f2', 0, '1/2'),
('dc8d3190-f66e-5ac0-a513-bcd798fcfa0d', '36ab7d53-1295-5e09-a32e-c6ca083685f2', 1, '2/3'),
('1aa16d55-c078-5fe3-aaab-adf100242368', '36ab7d53-1295-5e09-a32e-c6ca083685f2', 2, '3/4'),
('83174d98-e4b5-5b97-beaa-6a0a3e960ea8', '36ab7d53-1295-5e09-a32e-c6ca083685f2', 3, '4/5'),
('59b635c9-011b-5467-a2de-fd712358bf1e', 'ccd72b39-c5e0-5f48-aaee-3dfd9e4d8db2', 0, '6'),
('91258dfa-80df-54cf-8d2b-916e3827470a', 'ccd72b39-c5e0-5f48-aaee-3dfd9e4d8db2', 1, '8'),
('8c3b1daa-aa34-5668-ac36-430bcadf0652', 'ccd72b39-c5e0-5f48-aaee-3dfd9e4d8db2', 2, '9'),
('0b7235d2-2de6-576b-863a-30a348898ade', 'ccd72b39-c5e0-5f48-aaee-3dfd9e4d8db2', 3, '12'),
('ef8e109c-638e-5adf-b795-6b5b395f56b3', 'ee28d782-1c0d-548f-bc1f-743ffcf725a1', 0, '1, 2, 3'),
('30146fa7-e884-578a-80a9-d6cf7845fa46', 'ee28d782-1c0d-548f-bc1f-743ffcf725a1', 1, '2, 3, 5'),
('f6b6c97a-c91e-5239-9523-659fa8b79d18', 'ee28d782-1c0d-548f-bc1f-743ffcf725a1', 2, '4, 5, 6'),
('5d727672-e131-5ce2-bbeb-fdd2f9cbb3eb', 'ee28d782-1c0d-548f-bc1f-743ffcf725a1', 3, '6, 7, 8'),
('c03aba0a-8d2d-5182-baec-0bf9285cbf09', 'cb815cae-a478-5347-b252-878fc29142d0', 0, '2'),
('a5b0e3df-e6a8-5ce6-b0f5-cf9a0ba3d577', 'cb815cae-a478-5347-b252-878fc29142d0', 1, '12'),
('a8d89c19-82ea-51c9-aa34-b114ecf4f7f0', 'cb815cae-a478-5347-b252-878fc29142d0', 2, '18'),
('6ad99577-bbf5-5797-aa5a-f2f90b8b8074', 'cb815cae-a478-5347-b252-878fc29142d0', 3, '24'),
('06b3dbf8-1259-5075-833c-a426bd59ca0a', 'e657c576-e37d-52de-9ca4-b87ef0b00328', 0, '2'),
('14aded8b-4ba7-5171-94a9-6e74fc5c6301', 'e657c576-e37d-52de-9ca4-b87ef0b00328', 1, '3'),
('3fbe2649-b5a4-5547-be0d-269559d2c580', 'e657c576-e37d-52de-9ca4-b87ef0b00328', 2, '6'),
('bcea93d5-6d69-50c7-bbb8-9ea407d5ffed', 'e657c576-e37d-52de-9ca4-b87ef0b00328', 3, '9'),
('2051ec31-3388-5999-b14a-b9c02dce6a6b', 'e2101663-1bb4-5c7e-bbb9-5e30cec909b7', 0, '55'),
('ea140d45-4091-5fc4-92d6-5db35c649205', 'e2101663-1bb4-5c7e-bbb9-5e30cec909b7', 1, '60'),
('66441025-19ba-5a44-a36d-16748afc6c76', 'e2101663-1bb4-5c7e-bbb9-5e30cec909b7', 2, '65'),
('9e75826a-640b-57d5-9676-78a685446667', 'e2101663-1bb4-5c7e-bbb9-5e30cec909b7', 3, '70'),
('fe594256-c4b9-581a-b2d8-26967af0ea94', '7fe33026-c29f-595f-ad53-c00ba9476bea', 0, '15'),
('42470ac8-6dbb-557d-8195-1216e6a8c9ef', '7fe33026-c29f-595f-ad53-c00ba9476bea', 1, '20'),
('20156efe-ac85-5371-822a-acbdd375a842', '7fe33026-c29f-595f-ad53-c00ba9476bea', 2, '25'),
('7c06897e-bd66-5fca-aae1-3a82a375ccde', '7fe33026-c29f-595f-ad53-c00ba9476bea', 3, '30'),
('9ff09bad-dbdd-545f-aa43-ee8ac805373f', '19d00838-49d7-5017-a0e5-d0f6155c9dfa', 0, '3'),
('bfbc0758-f3f7-50b1-92c9-f91e6e5278cf', '19d00838-49d7-5017-a0e5-d0f6155c9dfa', 1, '6'),
('a98ac441-45e2-57fa-b6d3-b2ce7d2006aa', '19d00838-49d7-5017-a0e5-d0f6155c9dfa', 2, '9'),
('9051faa9-e506-5499-8fde-0e9c70a90371', '19d00838-49d7-5017-a0e5-d0f6155c9dfa', 3, '12'),
('992fdd33-a507-572c-99d7-aaafe22e8c6c', '22916c7e-a6dc-5d09-b4f6-2d81b5b40633', 0, '2'),
('31427e93-295b-50e2-8674-6ad3280e1e02', '22916c7e-a6dc-5d09-b4f6-2d81b5b40633', 1, '2.5'),
('e9339b86-f30a-5f90-8100-71b13f3eee7a', '22916c7e-a6dc-5d09-b4f6-2d81b5b40633', 2, '3'),
('7e5d7c78-0509-5448-90cf-c42e676ed17d', '22916c7e-a6dc-5d09-b4f6-2d81b5b40633', 3, '4'),
('476f2ca5-b709-5b5c-aabf-6847bcedfce5', '59b2a71c-8c08-576e-886f-887289fdd8e4', 0, '3'),
('842a65fe-1c89-5bd8-a78d-cdb3f2130d0b', '59b2a71c-8c08-576e-886f-887289fdd8e4', 1, '4'),
('d7fa039f-490b-593b-b364-683225a3379a', '59b2a71c-8c08-576e-886f-887289fdd8e4', 2, '5'),
('5fd2fcf4-07e7-5ec4-b25e-422a36d1dd73', '59b2a71c-8c08-576e-886f-887289fdd8e4', 3, '7'),
('4669246f-7aa6-5aad-8ffa-6859f8c4e666', '3f232da5-cc1f-5a33-8f62-6be78a46dc71', 0, '1'),
('2262a700-45b0-5087-9374-33cf7c81205b', '3f232da5-cc1f-5a33-8f62-6be78a46dc71', 1, '2'),
('7dd675bb-aaa3-569c-9d1d-59fe6fe0a9cc', '3f232da5-cc1f-5a33-8f62-6be78a46dc71', 2, '2.5'),
('2f5ae7a7-2b44-5274-9948-0b95aba4ffbf', '3f232da5-cc1f-5a33-8f62-6be78a46dc71', 3, '3'),
('05162850-58b8-5e57-9772-1ade2a15d7b6', '0790af8e-c829-506f-b138-3b4e9e4bfa59', 0, '2.5%'),
('a0e8de73-b1bb-59a8-813d-65d15c22b88c', '0790af8e-c829-506f-b138-3b4e9e4bfa59', 1, '25%'),
('da2c64e1-5f27-5a14-b998-1e31fc6222df', '0790af8e-c829-506f-b138-3b4e9e4bfa59', 2, '40%'),
('1c429c06-d206-52fc-aacd-8483aebc0636', '0790af8e-c829-506f-b138-3b4e9e4bfa59', 3, '50%'),
('4aa1e0b7-50ae-565f-84bb-cd836375d109', '7eb84b38-a3ac-5d84-b782-09f10565c995', 0, '10'),
('73c5b952-5f55-52b6-bd69-5d60276648da', '7eb84b38-a3ac-5d84-b782-09f10565c995', 1, '100'),
('736ab233-fd98-53b6-ad8a-b017d28cadf1', '7eb84b38-a3ac-5d84-b782-09f10565c995', 2, '1000'),
('9cdc01a5-b919-5c58-8120-5b63938040bd', '7eb84b38-a3ac-5d84-b782-09f10565c995', 3, '10000'),
('59b549ef-a56d-5c04-a0a1-a5f6fd1e3151', '337fe61d-b9a1-5b22-9413-1744b56c538f', 0, '60'),
('8d34ebbe-03b2-5b2f-81e1-20ee48f18945', '337fe61d-b9a1-5b22-9413-1744b56c538f', 1, '600'),
('b775fd17-4c16-5cab-9730-f636730b2504', '337fe61d-b9a1-5b22-9413-1744b56c538f', 2, '3600'),
('ac8d795a-a9e2-559e-abc2-e612d1de540f', '337fe61d-b9a1-5b22-9413-1744b56c538f', 3, '6000'),
('170a6a8c-2b72-535c-a73b-05a8f911a015', '1eb09698-b03d-574c-8c69-95a2ff94bc31', 0, '5%'),
('1aaf086e-d38d-57b0-a8e3-8f5e153c2ac5', '1eb09698-b03d-574c-8c69-95a2ff94bc31', 1, '50%'),
('373a4303-8091-5a0e-aaad-62dc679ab462', '1eb09698-b03d-574c-8c69-95a2ff94bc31', 2, '500%'),
('29b7ce86-6524-5fe0-b1b7-442feaf14349', '1eb09698-b03d-574c-8c69-95a2ff94bc31', 3, '0.5%'),
('f0961d1e-aea3-5fcb-9a2c-98f22113086c', 'a6a9002d-2ffe-5f69-bc14-45cebaa090e2', 0, '1/2'),
('ce44ab5a-79aa-5235-88fd-bb9120d32fd0', 'a6a9002d-2ffe-5f69-bc14-45cebaa090e2', 1, '3/8'),
('6c3e5b40-caf7-5ed4-b12a-f0d6f7edac1f', 'a6a9002d-2ffe-5f69-bc14-45cebaa090e2', 2, '1'),
('8230c5fb-bb0a-5df1-8f51-eeca98f33a65', 'a6a9002d-2ffe-5f69-bc14-45cebaa090e2', 3, '4/8'),
('5f913a5a-a59f-53a0-bc98-bad31c00c7ee', '6fc6f820-5f36-5e92-a6a8-2259bd9f048d', 0, '14'),
('20610b44-96cd-5bd4-8e92-52259dc21775', '6fc6f820-5f36-5e92-a6a8-2259bd9f048d', 1, '4'),
('2745f624-d287-5919-9593-66cf5bb364c0', '6fc6f820-5f36-5e92-a6a8-2259bd9f048d', 2, '20'),
('518dadab-d984-5a93-b416-0a5031880b32', '6fc6f820-5f36-5e92-a6a8-2259bd9f048d', 3, '17'),
('c5717ba1-2c35-51e8-b3da-44ed7a023bc7', 'bd51fab5-b126-51e6-b496-732eac2c8031', 0, '4'),
('da9921bb-5f25-5efe-a257-61cde780bd01', 'bd51fab5-b126-51e6-b496-732eac2c8031', 1, '14'),
('d1d44dea-4e78-5030-90aa-ba55a03557e1', 'bd51fab5-b126-51e6-b496-732eac2c8031', 2, '20'),
('89fa69d8-ec2e-558d-a014-90b380ee487a', 'bd51fab5-b126-51e6-b496-732eac2c8031', 3, '17'),
('309d6652-67c3-5e6e-a75b-8f47e204b1e0', 'dd43dd04-8604-5b4c-a43b-74da7c1c7aa4', 0, '1/5'),
('ab0cbf88-ecb3-5ea7-935b-7225809961c9', 'dd43dd04-8604-5b4c-a43b-74da7c1c7aa4', 1, '1/6'),
('8845543e-8bf1-5dd8-94ba-ecce5b7c8926', 'dd43dd04-8604-5b4c-a43b-74da7c1c7aa4', 2, '2/3'),
('d92dcd55-9049-56ca-bd28-4ed062a3bafd', 'dd43dd04-8604-5b4c-a43b-74da7c1c7aa4', 3, '3/2'),
('8afe98df-ad8f-515a-bad7-cdea956c48cd', '23050856-d5ea-57d9-9c96-02cad63c3de0', 0, '0.30'),
('143848f1-48f6-55b6-b2ca-d93d92d1ce16', '23050856-d5ea-57d9-9c96-02cad63c3de0', 1, '0.55'),
('1d897fab-ee14-5ed7-96a5-be0caffe56ce', '23050856-d5ea-57d9-9c96-02cad63c3de0', 2, '0.75'),
('4c36a615-7d7c-5bb5-bc60-5dad4af6e425', '23050856-d5ea-57d9-9c96-02cad63c3de0', 3, '1.25'),
('18203075-a189-54f5-a9dc-e1e38fd7ec5b', '23fa22b2-a7c9-57fc-a922-7608caad8e26', 0, '25'),
('33c7fdac-b4d5-5d32-9d6b-cc5ed11cdce1', '23fa22b2-a7c9-57fc-a922-7608caad8e26', 1, '65'),
('777b3096-5dac-5d55-94de-020e77c5ddfc', '23fa22b2-a7c9-57fc-a922-7608caad8e26', 2, '75'),
('18e00807-8b90-5135-bea1-01a6ae91a054', '23fa22b2-a7c9-57fc-a922-7608caad8e26', 3, '85'),
('b44a9534-e1af-5c31-ae35-95f8098621b5', '822074d0-6123-5cdd-8678-216d0840ffe2', 0, '24'),
('c5d9574d-8e1a-5459-8c2e-fcb9e7497435', '822074d0-6123-5cdd-8678-216d0840ffe2', 1, '30'),
('b4270948-a35f-541b-a7f6-7a90500f6714', '822074d0-6123-5cdd-8678-216d0840ffe2', 2, '36'),
('3d08bc77-fa6a-5eea-9657-ea0d3059c8a9', '822074d0-6123-5cdd-8678-216d0840ffe2', 3, '48'),
('2d08c97d-61da-5e43-90b5-a5782f67fc4e', 'e421552c-cf6f-57be-a3b6-2c813faf799c', 0, '0.15'),
('6e1c13cc-2b2f-53f5-81b6-216afed858c1', 'e421552c-cf6f-57be-a3b6-2c813faf799c', 1, '0.20'),
('211c1639-4df3-531e-90b6-e8ac0ef675eb', 'e421552c-cf6f-57be-a3b6-2c813faf799c', 2, '0.25'),
('f33e84fe-2f2e-5df4-99bf-a21c1e2cc509', 'e421552c-cf6f-57be-a3b6-2c813faf799c', 3, '0.50'),
('88bd1862-979c-5e20-bde1-e33df4d58814', '94afa57a-a827-5ec6-98a0-1cfb11d19e5b', 0, '−7'),
('c6f41a69-cea1-5be3-a35a-8f64d61239e5', '94afa57a-a827-5ec6-98a0-1cfb11d19e5b', 1, '0'),
('37b7d260-5094-50f4-972a-79cad37ffc1b', '94afa57a-a827-5ec6-98a0-1cfb11d19e5b', 2, '7'),
('3fe4908a-448e-54ed-a834-7da353689a5e', '94afa57a-a827-5ec6-98a0-1cfb11d19e5b', 3, '14'),
('8f38d8b4-06c6-5c39-851b-650071d5d77d', '0b92d7ea-da84-5984-a461-7b683a7cadb3', 0, '6'),
('45050099-bb6e-534f-9ddb-2e6f1b436084', '0b92d7ea-da84-5984-a461-7b683a7cadb3', 1, '7'),
('ebdb9db6-f38a-58fe-b343-64e63997e967', '0b92d7ea-da84-5984-a461-7b683a7cadb3', 2, '8'),
('9b0c6bca-249b-50b8-ba8d-a5f3c28d2d6a', '0b92d7ea-da84-5984-a461-7b683a7cadb3', 3, '14'),
('0a86ad1a-254b-5761-a2ef-5f0c11019378', '259634ad-6b79-5956-afaa-f94350e9f7ba', 0, '10'),
('622874f3-a447-503d-b67b-bb3d842ab3f2', '259634ad-6b79-5956-afaa-f94350e9f7ba', 1, '16'),
('a92fed25-4c82-59da-be03-cf95945e26a1', '259634ad-6b79-5956-afaa-f94350e9f7ba', 2, '25'),
('1fcf961d-fed3-5a62-9895-f61e6e023e01', '259634ad-6b79-5956-afaa-f94350e9f7ba', 3, '32'),
('c7b0ac87-840a-506c-82ec-cb735fa3508b', 'd46dabae-1c3c-52a0-b9e8-23fc9967d2af', 0, '215'),
('097b4cc5-e88e-5a67-a1ab-158840c9d742', 'd46dabae-1c3c-52a0-b9e8-23fc9967d2af', 1, '225'),
('dd0599bc-fe9d-513f-ac4f-97827e97d747', 'd46dabae-1c3c-52a0-b9e8-23fc9967d2af', 2, '230'),
('f4a3a038-8d1f-587d-9169-668dfe7d256b', 'd46dabae-1c3c-52a0-b9e8-23fc9967d2af', 3, '250'),
('166c0c7b-8a17-5557-8f77-4dad9c727d37', '63e5fab7-67a0-5f3a-bc2a-27507059ae03', 0, '20 and 44'),
('23b0a844-5860-5d5e-b6da-7638312fcec7', '63e5fab7-67a0-5f3a-bc2a-27507059ae03', 1, '24 and 40'),
('fc867c52-c70f-528c-86e1-ccc9bdf1a92b', '63e5fab7-67a0-5f3a-bc2a-27507059ae03', 2, '28 and 36'),
('32a1de0e-fb81-5d36-b477-69ff1e4d2454', '63e5fab7-67a0-5f3a-bc2a-27507059ae03', 3, '30 and 34'),
('cd3dfcaf-09f5-563f-9311-c064d7ade7d4', '86e6d50d-d058-5fd4-8fc0-bd8f5b8f336b', 0, '2'),
('03110d38-830b-5f3a-b8e0-09a2a614285f', '86e6d50d-d058-5fd4-8fc0-bd8f5b8f336b', 1, '4'),
('d0229445-1849-5b2b-b505-5bbf8162ffae', '86e6d50d-d058-5fd4-8fc0-bd8f5b8f336b', 2, '6'),
('b074ef31-5ecd-5eb1-b56e-42497fd44bf7', '86e6d50d-d058-5fd4-8fc0-bd8f5b8f336b', 3, '8'),
('41432354-bf1b-51e9-884b-9d8cb2330efd', 'bbfb46c9-6169-5a37-85d6-e57fe0ff4947', 0, '88'),
('508983d2-6677-5801-af98-180ed57e1d6e', 'bbfb46c9-6169-5a37-85d6-e57fe0ff4947', 1, '90'),
('3265b291-ff99-5f88-9058-432a5bd9a745', 'bbfb46c9-6169-5a37-85d6-e57fe0ff4947', 2, '92'),
('ce1108bc-ad64-5d11-a962-7b9ae1e83c27', 'bbfb46c9-6169-5a37-85d6-e57fe0ff4947', 3, '110'),
('3c77fdba-57ad-5333-8b1b-e7e207bbcd89', '97d0bddd-1fe9-5182-90cc-9940274f54f1', 0, '50'),
('f2681eff-854a-5591-9cac-c9ddcf97cabf', '97d0bddd-1fe9-5182-90cc-9940274f54f1', 1, '60'),
('f944678f-697f-5598-b367-d5f4c624ab03', '97d0bddd-1fe9-5182-90cc-9940274f54f1', 2, '90'),
('e2f479b4-0e9e-5930-89be-4409a6960f5a', '97d0bddd-1fe9-5182-90cc-9940274f54f1', 3, '120'),
('c62b1817-0358-5277-90f5-18724a091732', '76a5444a-c7fc-58bf-bb3c-9d9281666676', 0, '4'),
('9058399a-e891-57a4-b766-daa5ffe99c53', '76a5444a-c7fc-58bf-bb3c-9d9281666676', 1, '6'),
('48b79298-b442-5af1-b746-f0290758586c', '76a5444a-c7fc-58bf-bb3c-9d9281666676', 2, '9'),
('5dc88bc3-a5bd-5e14-9288-6228c8112a22', '76a5444a-c7fc-58bf-bb3c-9d9281666676', 3, '12'),
('3c8827a1-24bf-5f99-8647-738d1f6918ce', '77a7845d-d304-587a-a005-0ac15a245dd2', 0, '40 km/h'),
('b4857b40-e96b-5485-9842-5e028d7cfd0c', '77a7845d-d304-587a-a005-0ac15a245dd2', 1, '50 km/h'),
('1ce90633-f98d-5c65-be86-804d78fdb0eb', '77a7845d-d304-587a-a005-0ac15a245dd2', 2, '60 km/h'),
('744af06f-5826-5d9a-b3f4-af930e1f32f1', '77a7845d-d304-587a-a005-0ac15a245dd2', 3, '120 km/h'),
('ddf1cef7-a81e-5391-93ad-c887a6fe7fc8', 'f78a50ba-7450-5d19-a874-0b54d5807d1a', 0, '80'),
('979032a4-aabe-5aee-81b6-d601a2edcad7', 'f78a50ba-7450-5d19-a874-0b54d5807d1a', 1, '100'),
('ba6a259b-071e-5e73-959a-fb77bbf0df1d', 'f78a50ba-7450-5d19-a874-0b54d5807d1a', 2, '200'),
('4aaadb30-7689-5b5a-a183-8c08b039a226', 'f78a50ba-7450-5d19-a874-0b54d5807d1a', 3, '800'),
('07e7efa9-eb89-5f5e-97de-3324e0de9e0f', 'a46cb43b-08ed-514a-8e26-0242c9773360', 0, '1,100'),
('fed4f1ab-af8d-5df6-98c9-3d0314d87b30', 'a46cb43b-08ed-514a-8e26-0242c9773360', 1, '1,200'),
('5dd75aea-e410-5cd3-b4d4-9d30a6a11510', 'a46cb43b-08ed-514a-8e26-0242c9773360', 2, '1,210'),
('5e96d438-a41c-56ac-991a-a8f28275142d', 'a46cb43b-08ed-514a-8e26-0242c9773360', 3, '1,220'),
('e54fe34a-f5da-5b60-b877-624d92cc75ee', 'c8078c2e-3fb6-568c-a6db-105972a905d7', 0, '45 km/h'),
('d2100a0f-1056-5d0a-a32e-678c91771add', 'c8078c2e-3fb6-568c-a6db-105972a905d7', 1, '50 km/h'),
('3700e7c5-6f37-50ba-a64c-924e46ee794e', 'c8078c2e-3fb6-568c-a6db-105972a905d7', 2, '55 km/h'),
('3bc06123-2e39-53c5-84d4-b2ec0afc05b0', 'c8078c2e-3fb6-568c-a6db-105972a905d7', 3, '100 km/h'),
('abc872b5-6398-56b5-bf71-620de2b0bad3', '6142a145-7f34-5771-86c1-5efc471ca4fc', 0, '11'),
('e6984676-d389-5c61-81c7-bf7a674ca105', '6142a145-7f34-5771-86c1-5efc471ca4fc', 1, '12'),
('7e8e6298-368a-56e6-bbbe-753f2b42b0da', '6142a145-7f34-5771-86c1-5efc471ca4fc', 2, '12.5'),
('e7849501-fac2-5391-8900-682ec46c7d96', '6142a145-7f34-5771-86c1-5efc471ca4fc', 3, '13'),
('26b2496e-cfff-5879-b5e7-fc788a7fac79', '46bea519-a193-5026-902e-506a785094a0', 0, '1/6'),
('fbd9f9d8-baba-5c39-b759-8908890b8af9', '46bea519-a193-5026-902e-506a785094a0', 1, '1/3'),
('1e1b5608-5a16-5ec2-9cd1-daa27af47283', '46bea519-a193-5026-902e-506a785094a0', 2, '1/2'),
('9352196d-69f1-5202-8994-1e211eaee49d', '46bea519-a193-5026-902e-506a785094a0', 3, '2/3'),
('ea023d69-52b8-59d1-a870-4db0f250249c', 'b70080f9-90c9-597f-b979-cb1f4ddbeda0', 0, '1/8'),
('2329a20d-ecc3-5803-a047-b83a5d2dd205', 'b70080f9-90c9-597f-b979-cb1f4ddbeda0', 1, '1/4'),
('5c20f66e-6e8b-5d8d-ac30-c279ca632b45', 'b70080f9-90c9-597f-b979-cb1f4ddbeda0', 2, '1/3'),
('d78b574e-f121-566f-a37f-b7a406530c97', 'b70080f9-90c9-597f-b979-cb1f4ddbeda0', 3, '1/2'),
('20e8c9e0-40cb-59b0-9054-f3aeeadc85a5', '5f7ed8c5-d80e-5f39-af78-0b02d19f24db', 0, '20%'),
('3156b434-9687-56ba-8f9b-d8b13453374c', '5f7ed8c5-d80e-5f39-af78-0b02d19f24db', 1, '25%'),
('126d44cc-1571-539c-a945-74e4d222b4f0', '5f7ed8c5-d80e-5f39-af78-0b02d19f24db', 2, '30%'),
('5dac58cc-c8db-5f45-8f86-9307619fe8a3', '5f7ed8c5-d80e-5f39-af78-0b02d19f24db', 3, '80%'),
('8cfccba2-7aec-5b6d-9fba-561d135738ba', '4e5ae906-f94d-5b99-9bba-357fad86d262', 0, '12'),
('892edb47-afb5-55bc-86e6-893a80edd89a', '4e5ae906-f94d-5b99-9bba-357fad86d262', 1, '16'),
('804da4fb-247a-57cb-b7ea-2df7cc54aac1', '4e5ae906-f94d-5b99-9bba-357fad86d262', 2, '24'),
('ea451cec-1557-5a7f-bc42-d5f3842b4e27', '4e5ae906-f94d-5b99-9bba-357fad86d262', 3, '48'),
('98eab541-946d-57dc-a016-8c092120ec5f', '4689e970-07b6-51c7-bfba-1b78c3864b1d', 0, '10'),
('3e1bf861-e264-55c2-8287-cdf11e33d736', '4689e970-07b6-51c7-bfba-1b78c3864b1d', 1, '20'),
('95e9e153-903f-51fb-9e6b-9e6f200638f1', '4689e970-07b6-51c7-bfba-1b78c3864b1d', 2, '25'),
('ab582d6d-4eed-5179-aa20-10f35e6640ec', '4689e970-07b6-51c7-bfba-1b78c3864b1d', 3, '32'),
('2bbbc5fc-1c62-53e2-a614-eddb1d42a873', 'c8ccdd37-5b56-54a0-8455-9c01c7dc6fc4', 0, '100'),
('c2e13e57-2473-5e5a-96ad-985662027fde', 'c8ccdd37-5b56-54a0-8455-9c01c7dc6fc4', 1, '180'),
('2a0de043-c5ed-52a8-a612-89df23fcf72a', 'c8ccdd37-5b56-54a0-8455-9c01c7dc6fc4', 2, '200'),
('f08f8647-ab95-5542-ac40-4a0c10b57937', 'c8ccdd37-5b56-54a0-8455-9c01c7dc6fc4', 3, '900'),
('6e678a88-de21-56de-a951-0aec28d48ff3', '3d6c7b6f-fb46-5ded-821b-8319492bd77d', 0, '21'),
('15b81e9f-064b-5eb0-b98c-34963748c395', '3d6c7b6f-fb46-5ded-821b-8319492bd77d', 1, '35'),
('c7dc8812-a3c9-5396-82a0-59123f0ad623', '3d6c7b6f-fb46-5ded-821b-8319492bd77d', 2, '210'),
('f766e052-dc09-52e8-8c58-0188b6965a89', '3d6c7b6f-fb46-5ded-821b-8319492bd77d', 3, '343'),
('f69f7e11-deaf-5a60-ae9a-0a1115f53848', 'b9863cc8-2c51-5f49-9ea2-a739648cdce4', 0, '1/12'),
('a77f41ed-3b5e-56ef-80ba-4270fa6d458c', 'b9863cc8-2c51-5f49-9ea2-a739648cdce4', 1, '1/9'),
('64980bfc-17f4-5c9b-aeb9-1a2d65d7b6e1', 'b9863cc8-2c51-5f49-9ea2-a739648cdce4', 2, '1/6'),
('3aca5c56-d764-53f4-ab24-e6c465b074c9', 'b9863cc8-2c51-5f49-9ea2-a739648cdce4', 3, '1/4'),
('c93a903f-bc55-5777-ba99-31ad8b6f7cb1', '72cd5afd-da6a-5ae8-b075-03e1c3bf2f00', 0, '1,100'),
('6c924e00-0c9c-57cc-bb15-32b8a4935b0a', '72cd5afd-da6a-5ae8-b075-03e1c3bf2f00', 1, '1,210'),
('5b5f3589-6c95-5211-8e62-a4e1309beb45', '72cd5afd-da6a-5ae8-b075-03e1c3bf2f00', 2, '1,300'),
('b9709765-cb25-5b41-80e6-7299017f1c66', '72cd5afd-da6a-5ae8-b075-03e1c3bf2f00', 3, '1,331'),
('270c2200-bd80-5e2e-a04f-f7506aae8610', '1e76e84b-5f03-5101-9d35-a926d7589289', 0, '2:5'),
('3431c3e4-106e-5bad-ae14-4116b9b67e7c', '1e76e84b-5f03-5101-9d35-a926d7589289', 1, '8:15'),
('3a1a9804-0186-535c-b312-d6512886cd3e', '1e76e84b-5f03-5101-9d35-a926d7589289', 2, '6:10'),
('19659050-ed2a-5cde-bea5-513d6179d8f9', '1e76e84b-5f03-5101-9d35-a926d7589289', 3, '4:5'),
('d8cc29bc-a395-5d1a-9a76-3628a672eba4', '3c72cc1f-6a2c-5b64-a7d6-130eff81027b', 0, '20'),
('ac214d8f-eae7-55e0-8a80-6daa3da60700', '3c72cc1f-6a2c-5b64-a7d6-130eff81027b', 1, '21'),
('62eefbec-a632-5d50-a1fb-fd237b2723e1', '3c72cc1f-6a2c-5b64-a7d6-130eff81027b', 2, '22'),
('67c14799-ce20-573d-bdfc-c3fec980a898', '3c72cc1f-6a2c-5b64-a7d6-130eff81027b', 3, '23'),
('43b81d15-ea29-5022-9d95-0129fca53e1d', '4c9e5221-7a79-52e4-a9ce-a8da0cdf84b3', 0, '8 years'),
('881e3cc3-b29e-5db2-9766-6223193eb8d9', '4c9e5221-7a79-52e4-a9ce-a8da0cdf84b3', 1, '10 years'),
('bbc4f938-aedd-5217-bb20-b33114059359', '4c9e5221-7a79-52e4-a9ce-a8da0cdf84b3', 2, '12.5 years'),
('eb5894f5-f498-5213-889e-7f69bc94f8af', '4c9e5221-7a79-52e4-a9ce-a8da0cdf84b3', 3, '16 years'),
('764a52da-328c-57e6-a892-9705721c319e', '57fbd7cd-9f69-5900-ab3e-4226babdcbf1', 0, '0'),
('8b394db2-2dfc-5999-9da3-e27d57247dd1', '57fbd7cd-9f69-5900-ab3e-4226babdcbf1', 1, '1'),
('44ba2968-25c5-587c-b535-db46ca6b3555', '57fbd7cd-9f69-5900-ab3e-4226babdcbf1', 2, '2'),
('f65e89b4-54b8-50bb-a1c9-f82f21de6cf3', '57fbd7cd-9f69-5900-ab3e-4226babdcbf1', 3, '4'),
('2a3e810f-aed3-5332-be2b-ecee9a1c97c2', 'b5a2d1d9-bc3a-5ae5-971e-5757bdf61d93', 0, '1.5'),
('83c1c3c7-c355-5e15-b925-9157c8d696cf', 'b5a2d1d9-bc3a-5ae5-971e-5757bdf61d93', 1, '2'),
('05314fc4-70b4-5508-a644-08be81346fa4', 'b5a2d1d9-bc3a-5ae5-971e-5757bdf61d93', 2, '3'),
('e83a3a8d-4e1d-586e-86d8-59a92750fdad', 'b5a2d1d9-bc3a-5ae5-971e-5757bdf61d93', 3, 'Diverges'),
('fc26a354-855d-5639-ac87-d69a7ecfc991', '04cfc655-b46c-5a11-8a3a-e26559917d0e', 0, 'Any program'),
('ca7b57ea-0952-5a3a-a1fb-4dd863693ab7', '04cfc655-b46c-5a11-8a3a-e26559917d0e', 1, 'A finite sequence of unambiguous steps'),
('c4c6aec9-f9b5-5925-be21-7b28453be96b', '04cfc655-b46c-5a11-8a3a-e26559917d0e', 2, 'A guess'),
('27cd85e5-571c-58d1-b1d2-676d78adff12', '04cfc655-b46c-5a11-8a3a-e26559917d0e', 3, 'A hardware device'),
('199c0520-7540-5e42-8596-29788a64f217', 'ae591c43-3c03-5c65-8f25-373f93e5b193', 0, 'Selection'),
('2e858cfd-78da-5b94-9898-79c6f26c6ac0', 'ae591c43-3c03-5c65-8f25-373f93e5b193', 1, 'Sequence'),
('f197f33c-c26b-5991-9cb4-f29c7c322d3d', 'ae591c43-3c03-5c65-8f25-373f93e5b193', 2, 'Iteration'),
('a3f204f4-ec1e-5b7d-9545-cdcc75db9541', 'ae591c43-3c03-5c65-8f25-373f93e5b193', 3, 'Recursion'),
('5a861c28-3f7f-5825-93c9-59a26aaa9ff6', 'd2dd054e-66d5-523f-9928-e9a581fc2469', 0, 'Sequence'),
('ff4006a2-1fdc-56f3-8ef4-82a391434d3d', 'd2dd054e-66d5-523f-9928-e9a581fc2469', 1, 'Selection'),
('c52e8ec7-e5d2-5ba6-b1c5-8c8fc1813168', 'd2dd054e-66d5-523f-9928-e9a581fc2469', 2, 'Iteration'),
('992758cb-89c0-5172-ac14-f3bf6b31e8af', 'd2dd054e-66d5-523f-9928-e9a581fc2469', 3, 'Encapsulation'),
('a579243e-95dd-5438-a5a9-cf7b1af24aa3', '11d3ac91-9ee3-56ee-b9f2-f484449e3197', 0, 'Iteration'),
('6db4666b-7288-52f5-9f07-703f42cc3385', '11d3ac91-9ee3-56ee-b9f2-f484449e3197', 1, 'Selection'),
('49499a11-1fc3-59d2-9920-d8e6aca87eeb', '11d3ac91-9ee3-56ee-b9f2-f484449e3197', 2, 'Sequence'),
('48b80201-8375-5b3f-8d46-556d6fd85fd7', '11d3ac91-9ee3-56ee-b9f2-f484449e3197', 3, 'Abstraction'),
('07e2136b-fa57-519c-b1fe-b67be6f6a58f', '07755aec-415f-5d08-9bb1-1f3657d5b676', 0, 'Determinism'),
('5ababa8e-3a16-5701-9a63-56d4d098b808', '07755aec-415f-5d08-9bb1-1f3657d5b676', 1, 'Termination'),
('6ca3121c-262e-511b-8f61-1b9c7cdd1ef5', '07755aec-415f-5d08-9bb1-1f3657d5b676', 2, 'Input'),
('73401680-b600-509b-905a-3121b79bad15', '07755aec-415f-5d08-9bb1-1f3657d5b676', 3, 'Correctness'),
('ec3ffb9d-02e5-50fc-92da-4c8d992956d9', '6d7839eb-566b-57e2-9e4c-7d96c92d2129', 0, 'It is short'),
('11d1ebc6-2a71-54dd-8988-cca59bc84b62', '6d7839eb-566b-57e2-9e4c-7d96c92d2129', 1, 'It terminates on all valid inputs with the right output'),
('f7bfd33c-8a6a-5f6f-8de5-207e3690d52d', '6d7839eb-566b-57e2-9e4c-7d96c92d2129', 2, 'It uses a loop'),
('31b27d6a-7119-5cdb-84f2-fcefbb59e81f', '6d7839eb-566b-57e2-9e4c-7d96c92d2129', 3, 'It has comments'),
('fdaab863-86be-53c6-92f9-35d8a6580ccb', 'c92c6a58-4c7a-5be3-b3f0-8572f10767b1', 0, 'It uses limited memory'),
('e1caafb8-542b-593a-862b-3bbc0e94bf76', 'c92c6a58-4c7a-5be3-b3f0-8572f10767b1', 1, 'It has a finite number of steps'),
('00bcde07-69bb-5052-893c-f9ada24b7aa2', 'c92c6a58-4c7a-5be3-b3f0-8572f10767b1', 2, 'It can run forever'),
('cd5b2d91-4a56-5249-96a2-7eb3ddbb9bad', 'c92c6a58-4c7a-5be3-b3f0-8572f10767b1', 3, 'It has no inputs'),
('7d1fd8c9-7910-5a0a-a28a-f34812bcaee3', '4f934687-a31c-57bd-9c22-304867fa95b6', 0, 'Its output'),
('f0ea04bb-cd36-5068-bfb2-a49286d2f75c', '4f934687-a31c-57bd-9c22-304867fa95b6', 1, 'Data given to it'),
('f5d93f16-7824-5dce-b066-c47611778705', '4f934687-a31c-57bd-9c22-304867fa95b6', 2, 'Its implementation'),
('1f04c13b-c281-5d40-afe0-7d698d657b5e', '4f934687-a31c-57bd-9c22-304867fa95b6', 3, 'Its file name'),
('3285df2c-f5a8-5a1f-be2a-99fb26b39d4e', '6d896393-cbc3-5fc6-9bdf-3b6f40beeea3', 0, 'It runs faster than code'),
('86bfaacb-7ba0-53f9-b8e6-4b6e079cca3e', '6d896393-cbc3-5fc6-9bdf-3b6f40beeea3', 1, 'It expresses logic independent of a language'),
('8ac23a89-d08c-5d05-8f92-b2f103e0debc', '6d896393-cbc3-5fc6-9bdf-3b6f40beeea3', 2, 'It replaces testing'),
('645153e2-114a-5269-b08f-6e2df3c8bd62', '6d896393-cbc3-5fc6-9bdf-3b6f40beeea3', 3, 'It hides the algorithm'),
('728f6b8e-df0e-53f5-9d77-1e51706d7386', 'cd6ae260-e70d-5eb1-aa72-250dcd68ff86', 0, 'Process'),
('a1987237-d9fe-55a0-9f07-b9700e9ea22e', 'cd6ae260-e70d-5eb1-aa72-250dcd68ff86', 1, 'Decision'),
('66b61f47-2809-54d8-b361-a08078c7cc76', 'cd6ae260-e70d-5eb1-aa72-250dcd68ff86', 2, 'Start or end'),
('f696ef69-4579-50bc-9ec7-a5d2d4f9a9de', 'cd6ae260-e70d-5eb1-aa72-250dcd68ff86', 3, 'Input'),
('150a164d-2e66-5faf-ac2e-8045d8da47c5', 'd6b9050a-6f76-51bc-b2dd-30e5d5751990', 0, 'A condition true before and after each iteration'),
('d6ead574-e78c-5dfc-83a4-ebe3ef4fb0e4', 'd6b9050a-6f76-51bc-b2dd-30e5d5751990', 1, 'A value that never changes'),
('648ce277-44ed-54ce-b846-f4a19d12bd07', 'd6b9050a-6f76-51bc-b2dd-30e5d5751990', 2, 'A break statement'),
('97e842f1-53f1-5702-9897-ab7c0f9d1f0c', 'd6b9050a-6f76-51bc-b2dd-30e5d5751990', 3, 'A bug'),
('15d8c20c-c2fd-5519-89e7-a29870f5e497', '67a0d18a-de77-5044-9703-cff962143388', 0, 'Loop'),
('6617b465-9a61-5d35-b9b4-732ba0ecba3c', '67a0d18a-de77-5044-9703-cff962143388', 1, 'Base case'),
('bc9379fa-84d3-508e-a22f-0d60c78c2355', '67a0d18a-de77-5044-9703-cff962143388', 2, 'Global variable'),
('65884fda-0e82-5496-8b08-fc7aa4cb78e8', '67a0d18a-de77-5044-9703-cff962143388', 3, 'Random number'),
('e7e212e8-1ef5-514b-98df-f52095437472', '5f2a8d4d-7c09-5860-970c-ba7cff533a77', 0, 'A larger problem'),
('cc1f5b51-7e68-5225-b21e-56537b133155', '5f2a8d4d-7c09-5860-970c-ba7cff533a77', 1, 'The base case'),
('282e0564-8622-5e4e-8b93-52902f356a21', '5f2a8d4d-7c09-5860-970c-ba7cff533a77', 2, 'A random state'),
('cc754fc3-50fc-5644-9d24-818485912f1a', '5f2a8d4d-7c09-5860-970c-ba7cff533a77', 3, 'The original state'),
('ec913f77-f79d-5b14-83e9-61b8203e4aae', 'd19a5280-38fb-5281-bd4f-d3fc71e50558', 0, 'Trying every possible option'),
('b19490e7-ae25-508a-9e0b-362bfdd97f1b', 'd19a5280-38fb-5281-bd4f-d3fc71e50558', 1, 'A heuristic'),
('afeb9b93-368a-5ef6-ae05-ac2eae1ea646', 'd19a5280-38fb-5281-bd4f-d3fc71e50558', 2, 'A random search'),
('2889511e-eb85-50c6-ba8e-e8e44a1e14cc', 'd19a5280-38fb-5281-bd4f-d3fc71e50558', 3, 'Ignoring the problem'),
('351ac042-b696-53f7-8e97-2c5da96ee8db', 'fddf4715-8804-5e24-98ce-5d90ea2f7fc3', 0, 'A single piece'),
('5884adb0-a7a4-5b45-8602-f3729e129cd3', 'fddf4715-8804-5e24-98ce-5d90ea2f7fc3', 1, 'Independent subproblems'),
('e85d30cc-8c43-578b-82eb-5496ec254c1e', 'fddf4715-8804-5e24-98ce-5d90ea2f7fc3', 2, 'Random parts'),
('4a79ebe8-d7a0-52e8-b9b1-1dd3cbf88edf', 'fddf4715-8804-5e24-98ce-5d90ea2f7fc3', 3, 'No parts'),
('9775b67d-d2a7-5cd1-9979-7948cf9b238f', 'ed67dc22-465b-5ad3-84f9-afc1ddc8142f', 0, 'Considering all options globally'),
('ad0a4241-8dd0-519c-b80e-a4b149a12b89', 'ed67dc22-465b-5ad3-84f9-afc1ddc8142f', 1, 'Choosing the locally best option at each step'),
('0270fda4-ddf0-5721-a7b0-e9fd05109ae4', 'ed67dc22-465b-5ad3-84f9-afc1ddc8142f', 2, 'Random choice'),
('f5075304-da67-5988-ab2c-507472f18782', 'ed67dc22-465b-5ad3-84f9-afc1ddc8142f', 3, 'Ignoring all data'),
('ba23921f-d884-5866-a4d8-7d682d4b1086', '0c703445-b591-5dff-addc-81ccc8ee0009', 0, 'Only one solution'),
('436fa477-9c69-57ea-b88e-c56d659b6913', '0c703445-b591-5dff-addc-81ccc8ee0009', 1, 'Overlapping subproblems'),
('1fe0579b-0f67-5a48-a4c1-d292f6fe72b0', '0c703445-b591-5dff-addc-81ccc8ee0009', 2, 'No states'),
('e18b640a-6e35-520a-a9e1-77a808e7d891', '0c703445-b591-5dff-addc-81ccc8ee0009', 3, 'Random outcomes'),
('70837ba9-b0bd-5dc9-9625-728f2fdc3503', '25acec70-7e0b-5834-a952-70e57b94eaaa', 0, 'The problem is linear'),
('8920daa4-fcec-5132-b3df-9814ce2a2108', '25acec70-7e0b-5834-a952-70e57b94eaaa', 1, 'Partial solutions may need to be undone'),
('b1be6331-d8dc-5d5c-9497-986ffaa6be1f', '25acec70-7e0b-5834-a952-70e57b94eaaa', 2, 'Only one attempt is allowed'),
('7a7c863f-5c1a-584e-b66a-7ebe0257a7ca', '25acec70-7e0b-5834-a952-70e57b94eaaa', 3, 'Nothing can be changed'),
('7ed2f1ec-bf75-5108-b1c8-ed6bd76c4463', '5a654d79-90df-52d5-a796-476623c187a9', 0, 'Running it mentally or with output step by step'),
('58d9eea8-a5e9-5e5b-9333-5b89bc726048', '5a654d79-90df-52d5-a796-476623c187a9', 1, 'Writing it in a foreign language'),
('2f80dc96-20cd-586e-844f-e382dff62140', '5a654d79-90df-52d5-a796-476623c187a9', 2, 'Skipping steps'),
('497ab4ca-70c5-5f7e-b094-29d258cc0b41', '5a654d79-90df-52d5-a796-476623c187a9', 3, 'Ignoring output'),
('084fff47-7baa-5f8c-a848-4a97421d4480', '445696d9-5321-5996-966e-e4dda083cab5', 0, 'Process'),
('714b5a54-dc03-53eb-9f5e-08b140a4fb15', '445696d9-5321-5996-966e-e4dda083cab5', 1, 'Decision'),
('95879a0f-b108-5a45-b090-1be23feb034d', '445696d9-5321-5996-966e-e4dda083cab5', 2, 'Input'),
('266b8b97-bfbd-5442-a0b9-b087947671c7', '445696d9-5321-5996-966e-e4dda083cab5', 3, 'Terminal'),
('f0148561-354e-547e-ac30-b0c43b6e720b', '0176bb34-371d-5ff8-8656-0f78d7f195b0', 0, 'Process'),
('a34d210d-3203-5188-9ba4-a06db93fa3b0', '0176bb34-371d-5ff8-8656-0f78d7f195b0', 1, 'Decision'),
('83d54fce-d78e-53e2-b2b2-c779e43e678b', '0176bb34-371d-5ff8-8656-0f78d7f195b0', 2, 'Terminal'),
('c8b026f1-7d9f-5040-9719-7e1c59670b6d', '0176bb34-371d-5ff8-8656-0f78d7f195b0', 3, 'I/O'),
('4e4360f4-b00a-5a6b-825f-e15f97a81e60', 'c6dce397-ee78-503c-8de3-a5fba24a199d', 0, 'Process'),
('60a4ce01-7cb4-5de1-9c3e-5e04966c2a4f', 'c6dce397-ee78-503c-8de3-a5fba24a199d', 1, 'Input or output'),
('08d90024-93d5-5596-8f02-0ce70e6703bc', 'c6dce397-ee78-503c-8de3-a5fba24a199d', 2, 'Decision'),
('295ce75e-607a-5ce8-88d0-155be0bf1574', 'c6dce397-ee78-503c-8de3-a5fba24a199d', 3, 'Start'),
('81d2bd6b-04f3-5cbe-8cd1-7760cca12266', 'c909923e-890d-5535-8438-35aa411136f5', 0, 'Arbitrary jumps'),
('b66a4810-3459-54a3-8bd1-146a5ac8c005', 'c909923e-890d-5535-8438-35aa411136f5', 1, 'Single entry and single exit per block'),
('edd305d7-1fbf-504f-8628-b2222b93a1d7', 'c909923e-890d-5535-8438-35aa411136f5', 2, 'No flow control'),
('cf753d9a-a00e-5885-99cc-dcd92fcf61fd', 'c909923e-890d-5535-8438-35aa411136f5', 3, 'Random branching'),
('de9f2bae-75db-5ba2-9e09-6984039685d1', 'a5987260-3d43-509c-9c70-9327824b93c3', 0, 'Runs a known number of times'),
('10228772-b606-5746-9cb1-f5fc4d5b69bd', 'a5987260-3d43-509c-9c70-9327824b93c3', 1, 'Never ends'),
('b25f1d07-eea4-5d90-aedd-4b527d7bb916', 'a5987260-3d43-509c-9c70-9327824b93c3', 2, 'Runs once'),
('1294d936-aafc-563d-a1a1-9d3eb8e41e83', 'a5987260-3d43-509c-9c70-9327824b93c3', 3, 'Has no condition'),
('186a1c30-5c5f-5261-988c-56e5519306a3', '0e963b71-0ae9-5e9f-833a-f26e3d987bb8', 0, 'Before each iteration'),
('47f6ff1b-c82c-5398-84b6-710e6c693b35', '0e963b71-0ae9-5e9f-833a-f26e3d987bb8', 1, 'After each iteration'),
('c857a3c4-6d3b-5dcf-ad23-c14d2825da03', '0e963b71-0ae9-5e9f-833a-f26e3d987bb8', 2, 'Never'),
('df828a93-a4bb-5de9-ae1b-524ea73c0808', '0e963b71-0ae9-5e9f-833a-f26e3d987bb8', 3, 'Only once'),
('5511da80-6c2b-5eca-a663-c99bf54dfa9b', '3f5362c1-d786-50ae-bf9f-d01a3a3eb0fe', 0, 'Iteration count is known'),
('9da7340c-bfc0-5ae1-9450-d25b547d24b8', '3f5362c1-d786-50ae-bf9f-d01a3a3eb0fe', 1, 'Condition is unknown'),
('4ddfea57-966e-5371-8b03-e73e74afacb0', '3f5362c1-d786-50ae-bf9f-d01a3a3eb0fe', 2, 'No counter exists'),
('6769ca8d-070d-5cc9-b621-d19582961858', '3f5362c1-d786-50ae-bf9f-d01a3a3eb0fe', 3, 'Recursion is required'),
('441d5dc8-c575-568d-8503-f8a7f354a501', '2733cc96-a610-5d36-b41d-e1b5e054744f', 0, 'Skips the current iteration'),
('fdf728e6-b4ff-52c7-9038-c18eecae9d19', '2733cc96-a610-5d36-b41d-e1b5e054744f', 1, 'Exits the loop immediately'),
('bd4799bc-9c70-503a-964b-f68b4f03d31a', '2733cc96-a610-5d36-b41d-e1b5e054744f', 2, 'Restarts the loop'),
('3c5fb000-6023-5a19-b93a-d472dea3c998', '2733cc96-a610-5d36-b41d-e1b5e054744f', 3, 'Stops the program'),
('1af277fa-3720-5b2b-9468-5b1489beb197', 'cf09ae6f-7427-5ffd-9bbd-908b6cedbb62', 0, 'Exits the loop'),
('f38b02be-246b-5674-8eea-f82fe12ede77', 'cf09ae6f-7427-5ffd-9bbd-908b6cedbb62', 1, 'Skips to the next iteration'),
('e65d18df-82cf-59f0-998a-a0583db31d28', 'cf09ae6f-7427-5ffd-9bbd-908b6cedbb62', 2, 'Stops the program'),
('d58d22b4-d322-5799-9cfb-c726d9031444', 'cf09ae6f-7427-5ffd-9bbd-908b6cedbb62', 3, 'Declares a variable'),
('a56d9b38-0ccd-5d2f-b997-5f2447ba6f2a', '874c25cb-5f5b-542f-8267-ce8fa3333453', 0, 'Exits a function with an optional value'),
('a6ced1f4-2f9c-53a1-b71f-300f1034b5aa', '874c25cb-5f5b-542f-8267-ce8fa3333453', 1, 'Restarts the program'),
('7a2bc19e-a6f4-5f38-b759-de8bfae17d8b', '874c25cb-5f5b-542f-8267-ce8fa3333453', 2, 'Prints output'),
('db58a363-bcde-55f5-9ce5-e73df9b2dbfa', '874c25cb-5f5b-542f-8267-ce8fa3333453', 3, 'Declares a constant'),
('089d3a00-7c10-5257-8ff5-9d2292a676b1', '4fe6caad-851a-5a14-bafb-494a041d6957', 0, 'Avoid code duplication by naming a step sequence'),
('34c0acfe-c728-5f48-addb-978f01117e31', '4fe6caad-851a-5a14-bafb-494a041d6957', 1, 'Hide the algorithm from the programmer'),
('4a221a84-756b-5b31-9e0a-df8f0512d710', '4fe6caad-851a-5a14-bafb-494a041d6957', 2, 'Replace all loops'),
('09d3ade1-33df-53c2-a77c-12bd01e125a6', '4fe6caad-851a-5a14-bafb-494a041d6957', 3, 'Make programs longer'),
('c4edef5e-7e32-5062-86b0-fe79f236aa64', 'bb866585-261c-53de-971e-dd0be7626fae', 0, '3'),
('1fd7cbdc-6c4f-5213-9b1e-9e8bca5d47b4', 'bb866585-261c-53de-971e-dd0be7626fae', 1, '6'),
('d726ad3c-ae5b-5421-860a-dcd8ccbff991', 'bb866585-261c-53de-971e-dd0be7626fae', 2, '9'),
('43ff5b50-bee3-5fe0-981c-40b174e2c163', 'bb866585-261c-53de-971e-dd0be7626fae', 3, '10'),
('4113a492-9443-54ba-a121-362ccd82ca9c', 'a2588b2c-e507-59c9-97d6-d2b39eb5c50e', 0, '3'),
('2ff55db3-f3eb-5f1a-b2fb-98ccf6eb9d6d', 'a2588b2c-e507-59c9-97d6-d2b39eb5c50e', 1, '4'),
('e355ea6d-f5a6-5c11-b0d5-c0bc91261395', 'a2588b2c-e507-59c9-97d6-d2b39eb5c50e', 2, '5'),
('3838bf72-6061-5057-b77a-269869f03ab9', 'a2588b2c-e507-59c9-97d6-d2b39eb5c50e', 3, 'Infinite'),
('d8d5922b-03d4-5663-9d36-7bd8e4a4f48f', '88d1829a-129f-5ed5-a17e-74ff62a73215', 0, '4'),
('70f50984-3acf-52c2-88b2-3b89c5d6ea77', '88d1829a-129f-5ed5-a17e-74ff62a73215', 1, '12'),
('f3a59d77-2955-5f95-bed1-9c7d8c7ffd63', '88d1829a-129f-5ed5-a17e-74ff62a73215', 2, '24'),
('ab6cbf2d-6cc1-5a20-963f-89282534e4aa', '88d1829a-129f-5ed5-a17e-74ff62a73215', 3, '120'),
('142020fb-5be2-524d-9dc5-79e4f589c00d', 'eb1ad8c0-45a8-571b-8b63-eeabdf56d1df', 0, '3'),
('a62fdc24-87ad-5cd0-8757-cb285440e111', 'eb1ad8c0-45a8-571b-8b63-eeabdf56d1df', 1, '5'),
('cddeb7d5-b172-5d9b-b069-c29088a54279', 'eb1ad8c0-45a8-571b-8b63-eeabdf56d1df', 2, '8'),
('a01adb4b-12a8-5c78-8d55-a4125880866e', 'eb1ad8c0-45a8-571b-8b63-eeabdf56d1df', 3, '13')
ON CONFLICT (id) DO UPDATE SET
  option_text = EXCLUDED.option_text;

INSERT INTO question_options (id, question_id, option_order, option_text)
VALUES
('50c7e8c2-bb47-5d0f-97cc-d1f15a6ec0ca', '184ce994-f2d2-5716-af4d-932c0821101e', 0, '20'),
('e626b875-6eb5-5b35-8fe7-86bc325ace11', '184ce994-f2d2-5716-af4d-932c0821101e', 1, '14'),
('0f61e5e3-7eda-5554-b12a-53027440a4a4', '184ce994-f2d2-5716-af4d-932c0821101e', 2, '24'),
('fbf754bd-0870-50f2-90cc-2ac7aef85c97', '184ce994-f2d2-5716-af4d-932c0821101e', 3, '11'),
('4e0c894d-cdbb-5f26-9fb7-8c3302d224bc', '75f3c41e-d013-5c29-abde-ba1ce867374d', 0, 'Only before the loop'),
('a3a3fc87-deb4-5d5e-8f37-9a890ab2a5a3', '75f3c41e-d013-5c29-abde-ba1ce867374d', 1, 'Initialisation, maintenance and termination'),
('ef2f16af-f876-5202-8415-545c263bfbcd', '75f3c41e-d013-5c29-abde-ba1ce867374d', 2, 'Only the first iteration'),
('19565075-7e90-5d68-9b7d-a1e0997f6cbd', '75f3c41e-d013-5c29-abde-ba1ce867374d', 3, 'Only after the loop'),
('4e1d22e4-2ccd-515c-87ea-468ad2145453', '9c979fb1-b296-57b0-9490-cc60bcbf707f', 0, 'A condition that must hold before a call'),
('1771ce3b-f6c1-5df5-b011-48acdd1b129a', '9c979fb1-b296-57b0-9490-cc60bcbf707f', 1, 'A condition after the call'),
('94202cfb-a983-5c10-bc7b-ef2ba53f4532', '9c979fb1-b296-57b0-9490-cc60bcbf707f', 2, 'An infinite loop'),
('bfe008d8-31be-509f-ba0e-cc6fab581572', '9c979fb1-b296-57b0-9490-cc60bcbf707f', 3, 'A random check'),
('6857f7ec-7b97-506f-90d6-870ebbbd914a', 'bbf5dde7-5ad2-5894-bf8a-7bfb6329263e', 0, '3'),
('08f9c126-ba53-5d3f-8d55-f6cdafe472a5', 'bbf5dde7-5ad2-5894-bf8a-7bfb6329263e', 1, '5'),
('4283b2a4-d0da-5dc0-8959-4f71f66e1fca', 'bbf5dde7-5ad2-5894-bf8a-7bfb6329263e', 2, '7'),
('bd3bd4da-decb-5167-aa44-ae84a60048e1', 'bbf5dde7-5ad2-5894-bf8a-7bfb6329263e', 3, '9'),
('02822c9d-ef9b-5f63-820d-274bd1d8b0a3', '81f75277-caaf-5762-b9cf-a3bb55f13c58', 0, '2'),
('3cad7139-fc53-5c88-855d-6dcd1bc9a4c0', '81f75277-caaf-5762-b9cf-a3bb55f13c58', 1, '4'),
('14d5ae63-dbb2-53b4-86b1-2fe0d5c960fd', '81f75277-caaf-5762-b9cf-a3bb55f13c58', 2, '8'),
('bc4748ab-be13-5651-869a-56c6e6003f02', '81f75277-caaf-5762-b9cf-a3bb55f13c58', 3, '16'),
('dfd0748e-3d28-5a86-b289-ab8f6ad3f697', '9f5a7b97-4955-5b89-817b-27dd0d2e4b63', 0, '1'),
('2401c7e4-a2b4-58d9-a84c-caa1df510d92', '9f5a7b97-4955-5b89-817b-27dd0d2e4b63', 1, 'n/2'),
('c828c6ce-b430-5ce3-973a-ea7556e6a783', '9f5a7b97-4955-5b89-817b-27dd0d2e4b63', 2, 'n'),
('f051125e-cdb7-5f46-aaab-6af4babc24ce', '9f5a7b97-4955-5b89-817b-27dd0d2e4b63', 3, 'n²'),
('5f6c2e2f-e0aa-5496-92d5-f9da3f576a80', 'e006dff6-48a8-52eb-b368-fd64aa238b72', 0, 'n'),
('ec5f6ed9-4fa4-5677-917a-317b9fd360cb', 'e006dff6-48a8-52eb-b368-fd64aa238b72', 1, '2n'),
('b5004e46-8428-5e7c-9894-ba7e81d3854c', 'e006dff6-48a8-52eb-b368-fd64aa238b72', 2, 'n log n'),
('1213e97d-0cb7-541b-8ca3-41b204a79b0c', 'e006dff6-48a8-52eb-b368-fd64aa238b72', 3, 'n²'),
('bb81a7b0-09b2-50a2-abc6-7dad2832f9aa', '064aa273-978c-5be1-a649-8d041d5fd251', 0, '45'),
('06d5baea-f5d6-58c0-b77c-f16e1f6de92e', '064aa273-978c-5be1-a649-8d041d5fd251', 1, '50'),
('f6a322ab-f492-555c-b45f-693514a2e431', '064aa273-978c-5be1-a649-8d041d5fd251', 2, '55'),
('0bba6fd0-a93c-56de-b7a2-8b962afc3e9b', '064aa273-978c-5be1-a649-8d041d5fd251', 3, '100'),
('3baa69d6-afe3-5342-92cf-4eaafa1676be', '3abd7325-e997-5bd5-b406-542bf50f9f40', 0, '9'),
('e3ba059f-ac4e-50a6-a103-ca72743820a4', '3abd7325-e997-5bd5-b406-542bf50f9f40', 1, '10'),
('c554a01b-6083-5c6d-aa74-5f14b1554001', '3abd7325-e997-5bd5-b406-542bf50f9f40', 2, '11'),
('b028044b-d9d0-5937-803b-b28f6da6d119', '3abd7325-e997-5bd5-b406-542bf50f9f40', 3, 'Infinite'),
('aa20621d-0534-5a65-aa02-240c9bfb16fd', '193339fb-7ece-56f2-9122-93c2f8147cb5', 0, 'O(1)'),
('4a4636ed-6721-5d68-ae04-827e24729833', '193339fb-7ece-56f2-9122-93c2f8147cb5', 1, 'O(log n)'),
('4c6c7598-2ee7-5f87-a622-1aab72bcf9e7', '193339fb-7ece-56f2-9122-93c2f8147cb5', 2, 'O(n)'),
('1e91061c-1fb6-5923-bc1c-719b40fe19be', '193339fb-7ece-56f2-9122-93c2f8147cb5', 3, 'O(n²)'),
('6eabb9c4-e86a-5340-b680-cb3509053f06', 'a65ca82c-fd80-5d48-b6db-d45daf8ba5ae', 0, 'O(1)'),
('94ca1b98-220c-510d-8dfa-321cbf1f3915', 'a65ca82c-fd80-5d48-b6db-d45daf8ba5ae', 1, 'O(log n)'),
('5233e446-1c2e-580f-9ab4-5097894b9128', 'a65ca82c-fd80-5d48-b6db-d45daf8ba5ae', 2, 'O(n)'),
('b25a9b99-b7ae-5a98-bc1b-d3d941b50a55', 'a65ca82c-fd80-5d48-b6db-d45daf8ba5ae', 3, 'O(n²)'),
('ecb4bccd-bede-51eb-a90f-cb537a98ba62', 'fe1c8baa-3ca1-5e5e-aa9f-f16eb7ea3fbd', 0, '0 times'),
('e8042c13-dfaa-55c8-9db2-7acb37078383', 'fe1c8baa-3ca1-5e5e-aa9f-f16eb7ea3fbd', 1, 'n times'),
('c2bb7402-4bdf-5919-8a4d-067bbe900793', 'fe1c8baa-3ca1-5e5e-aa9f-f16eb7ea3fbd', 2, 'n² times'),
('89c73f63-da81-5c91-a759-69615fdb7670', 'fe1c8baa-3ca1-5e5e-aa9f-f16eb7ea3fbd', 3, 'log n times'),
('d035a791-eb0a-55f4-b664-b5316972910e', '6a36ba0c-4761-557f-9163-3f2721fa1ef4', 0, 'O(n)'),
('0b0d3cfd-849d-5a78-b647-d8a4f2133e86', '6a36ba0c-4761-557f-9163-3f2721fa1ef4', 1, 'O(n log n)'),
('25083915-da04-589b-8092-f864f866da1b', '6a36ba0c-4761-557f-9163-3f2721fa1ef4', 2, 'O(n²)'),
('46aaa648-e210-59d3-ac8c-25219e6cc8ab', '6a36ba0c-4761-557f-9163-3f2721fa1ef4', 3, 'O(2ⁿ)'),
('9e90b4ea-eb0f-5f6a-a6fd-2a24923c8e26', '7a2c747a-f634-550a-84df-f1b3200a3509', 0, 'O(log n)'),
('89703d63-5dca-5e1c-b796-c9ef78587916', '7a2c747a-f634-550a-84df-f1b3200a3509', 1, 'O(n)'),
('3e737ab9-3632-566f-804e-79672ac50926', '7a2c747a-f634-550a-84df-f1b3200a3509', 2, 'O(n log n)'),
('da2336b2-0975-5d7c-9a50-c076926bfefe', '7a2c747a-f634-550a-84df-f1b3200a3509', 3, 'O(n²)'),
('dbf01b8e-a31f-57ab-aef3-4d8e92bd9429', 'ee7628c4-f991-5da6-9e23-ee8ef83d00b2', 0, '5'),
('9a2f8234-498e-570e-b480-a10f1028015e', 'ee7628c4-f991-5da6-9e23-ee8ef83d00b2', 1, '10'),
('3abe98bc-c71f-516d-a333-c3df24b32a21', 'ee7628c4-f991-5da6-9e23-ee8ef83d00b2', 2, '32'),
('f232f8e1-08b8-57fd-a979-4d64cd43b5e3', 'ee7628c4-f991-5da6-9e23-ee8ef83d00b2', 3, '512'),
('8663b074-9b52-59e5-90f3-684eb5a2699a', '768d65c1-4523-5b05-a4b3-bf964cc7bd2c', 0, '3'),
('8a500402-7c88-5086-9d57-cd218cb112eb', '768d65c1-4523-5b05-a4b3-bf964cc7bd2c', 1, '4'),
('9e0fd260-3f7c-538d-a985-a57df8579981', '768d65c1-4523-5b05-a4b3-bf964cc7bd2c', 2, '5'),
('a86002c6-173a-5d44-a16f-6f4d10ab2718', '768d65c1-4523-5b05-a4b3-bf964cc7bd2c', 3, '7'),
('de217660-5316-5ce0-bd91-c93a3767e74a', '9b0a33b8-1081-5205-ba85-60bfb11ad2fb', 0, 'Running it once'),
('946ae111-fc68-5b4b-81c6-5fd5023b9d2e', '9b0a33b8-1081-5205-ba85-60bfb11ad2fb', 1, 'Showing a well-founded measure decreases each iteration'),
('0c8c9af4-fed2-501b-af61-7df93ca59b9c', '9b0a33b8-1081-5205-ba85-60bfb11ad2fb', 2, 'Adding comments'),
('b5af529f-ef4e-5054-9f50-6f8686910e1a', '9b0a33b8-1081-5205-ba85-60bfb11ad2fb', 3, 'Measuring runtime'),
('aa37e538-434a-5b2f-a725-7d0e58d7a743', '0b827a2d-3d6d-5736-bc0b-e914b23aa313', 0, 'sum decreases'),
('57b87e19-6915-50ed-8dfd-9decae3b1974', '0b827a2d-3d6d-5736-bc0b-e914b23aa313', 1, 'After the update, sum equals the sum of elements processed including a[i]'),
('7a377dc2-e7bb-5f34-9ef9-59a2e144f697', '0b827a2d-3d6d-5736-bc0b-e914b23aa313', 2, 'The invariant is discarded'),
('e7408088-426e-5f7d-a4b7-4e48b7d78dc3', '0b827a2d-3d6d-5736-bc0b-e914b23aa313', 3, 'The loop stops'),
('06097c07-677f-5765-b13c-c3fdde029c2b', 'dac10b08-606b-5647-96a4-9f6dc71c56ac', 0, 'The worst-case bound is O(n)'),
('e5af03f9-e609-5736-a3d8-c72ba4b19317', 'dac10b08-606b-5647-96a4-9f6dc71c56ac', 1, 'Both bounds are valid; the worst-case bound is O(n²)'),
('116828a2-38b1-5bdf-a313-205fb5561264', 'dac10b08-606b-5647-96a4-9f6dc71c56ac', 2, 'Only the best case matters'),
('3fbabbbd-85e5-594b-97e4-0e4699842b9a', 'dac10b08-606b-5647-96a4-9f6dc71c56ac', 3, 'The algorithm is O(1)'),
('db3e0c0e-4065-56dc-bc2c-e32e7ab45fff', 'bc6be61d-cbca-5308-9596-419e9a8c3cf3', 0, 'n'),
('03fb0324-1dc2-579b-8b41-5e1d218e2c05', 'bc6be61d-cbca-5308-9596-419e9a8c3cf3', 1, 'n²'),
('67baa1b4-2792-5b82-a1ef-df6b6da0faa3', 'bc6be61d-cbca-5308-9596-419e9a8c3cf3', 2, '2ⁿ'),
('3749081e-9a23-56e4-ab33-3c3eca6180d9', 'bc6be61d-cbca-5308-9596-419e9a8c3cf3', 3, 'n!'),
('c5efcc99-b545-556a-affa-ef30fe40d903', '8402ccba-0f04-5675-83bc-d54625aefa9c', 0, 'Repeat a block'),
('495c5428-2f82-5ef3-adfa-8352074674c8', '8402ccba-0f04-5675-83bc-d54625aefa9c', 1, 'Choose one of two paths based on a condition'),
('617e2741-7e2e-5f23-a841-e9f2638ef9c6', '8402ccba-0f04-5675-83bc-d54625aefa9c', 2, 'Declare a variable'),
('9e3e90ff-b79b-58a4-8681-3d9fee188dde', '8402ccba-0f04-5675-83bc-d54625aefa9c', 3, 'Print output'),
('528868aa-ca32-5352-b7ff-e6529e71b9fa', 'db94c0d9-e132-5264-af08-d803992e9364', 0, 'Exactly once'),
('480b8163-0db2-5985-b739-9733c2fb8ff7', 'db94c0d9-e132-5264-af08-d803992e9364', 1, 'While its condition is true'),
('99dd8324-1b9e-5742-abf5-ffa32ad8c4fa', 'db94c0d9-e132-5264-af08-d803992e9364', 2, 'Always forever'),
('dd738a26-4efa-5e13-bb57-f41ede7948d1', 'db94c0d9-e132-5264-af08-d803992e9364', 3, 'Only after a break'),
('7017bc98-fa74-59be-982d-06fd7758d620', '0002c08d-2459-5c4c-8b38-c5e412be9185', 0, 'for initialisation; condition; update'),
('532e0d9b-5310-5574-8ea6-6118e7fa7cb2', '0002c08d-2459-5c4c-8b38-c5e412be9185', 1, 'for condition; initialisation; update'),
('ece84174-5dbf-5fa1-b88c-51d4cf5f8ba5', '0002c08d-2459-5c4c-8b38-c5e412be9185', 2, 'for update; condition; initialisation'),
('d8ab629b-b869-59c6-926a-9eec04ed9f6e', '0002c08d-2459-5c4c-8b38-c5e412be9185', 3, 'for body; condition'),
('f7c6b5ce-32cd-5bf9-9e13-b4404e6bfc2e', 'd90bbee7-69f4-5134-bee1-9d0a98c6dfd2', 0, 'Tests the condition before the body'),
('cefcf09f-24d2-56f7-adc9-3404ea304f2f', 'd90bbee7-69f4-5134-bee1-9d0a98c6dfd2', 1, 'Always runs the body at least once'),
('aa1937dd-7a5c-516b-ae08-22fd2276f361', 'd90bbee7-69f4-5134-bee1-9d0a98c6dfd2', 2, 'Never terminates'),
('4a87e569-7f75-5508-a9ee-e56421847169', 'd90bbee7-69f4-5134-bee1-9d0a98c6dfd2', 3, 'Has no body'),
('83fc388f-1893-5f17-ae35-3fe09de7273f', '01c91e0d-78f4-501a-b97d-5780a249c334', 0, 'Repeat a block'),
('cc700a75-9f90-595c-bc17-2aa9b69aaa7d', '01c91e0d-78f4-501a-b97d-5780a249c334', 1, 'Select among many cases'),
('d45788bb-9bd3-5681-a3cb-295f4a36737f', '01c91e0d-78f4-501a-b97d-5780a249c334', 2, 'Declare constants'),
('7c150b58-6dde-571f-9a1c-76151d15458b', '01c91e0d-78f4-501a-b97d-5780a249c334', 3, 'Handle exceptions'),
('3e9fad79-9c04-5bd1-aa68-8cd82d164a96', '06770d44-5507-503d-8319-3d4937261943', 0, 'Skipping one iteration'),
('06c1025f-8def-5099-8fd9-68780320637a', '06770d44-5507-503d-8319-3d4937261943', 1, 'Exiting the loop'),
('690bc1be-d59a-507e-89f6-0343baa9877c', '06770d44-5507-503d-8319-3d4937261943', 2, 'Restarting the loop'),
('14772dfe-3c82-59bc-a8d6-f415eadd8e2e', '06770d44-5507-503d-8319-3d4937261943', 3, 'Stopping the program'),
('290c2d94-707e-56de-a56c-e3a6481535f3', 'd1b264f0-9c7f-5fd6-9b2b-f5befb54dd2b', 0, 'Loop exit'),
('18e6e280-e17a-5f04-b059-15d8f69183e0', 'd1b264f0-9c7f-5fd6-9b2b-f5befb54dd2b', 1, 'Jump to the next iteration'),
('03b4b579-a693-5bfd-8915-428b7ac89715', 'd1b264f0-9c7f-5fd6-9b2b-f5befb54dd2b', 2, 'Infinite loop'),
('f2e7eaf6-5f2c-5686-b56e-fc260083c40a', 'd1b264f0-9c7f-5fd6-9b2b-f5befb54dd2b', 3, 'Immediate return'),
('01ce6422-2be1-5bf7-b63f-a8cdcad63224', '8208631d-1506-5a84-95d6-288f1697ad47', 0, 'Ends the function'),
('eb58edd5-8a2e-579e-a303-3d12844b0306', '8208631d-1506-5a84-95d6-288f1697ad47', 1, 'Continues the loop'),
('edc5191e-210b-5f4f-ac92-6ec15c78b19e', '8208631d-1506-5a84-95d6-288f1697ad47', 2, 'Prints output'),
('b3538850-0eeb-58d4-995a-3e8728bf6023', '8208631d-1506-5a84-95d6-288f1697ad47', 3, 'Declares a variable'),
('ebce0312-ebdc-589b-8f5f-87d10741cbb1', 'a5ba0602-c5fa-5278-8b8c-84ca04d5bca2', 0, 'Steps execute in order'),
('14571a52-0edc-51cc-9847-f3c76d547b29', 'a5ba0602-c5fa-5278-8b8c-84ca04d5bca2', 1, 'Steps execute randomly'),
('f7a73dd4-3a39-5af2-87ae-c1b7bad2c608', 'a5ba0602-c5fa-5278-8b8c-84ca04d5bca2', 2, 'Steps execute in parallel'),
('c3a783df-90ab-5d5f-a328-3d4377235f83', 'a5ba0602-c5fa-5278-8b8c-84ca04d5bca2', 3, 'Steps never execute'),
('34b2b963-368c-5f21-b4dd-adcc8100dd96', '1058d04d-6adb-5965-a5fd-402b32cfcd85', 0, 'Flow depends on conditions'),
('31f3dd9a-2ea4-5a13-976c-8ba5e0bc7246', '1058d04d-6adb-5965-a5fd-402b32cfcd85', 1, 'Flow ignores conditions'),
('65ccfcf1-98f4-5e16-85ba-f4176621d65b', '1058d04d-6adb-5965-a5fd-402b32cfcd85', 2, 'Flow is always linear'),
('59bbfb00-5762-56b8-837d-97f542efbbfb', '1058d04d-6adb-5965-a5fd-402b32cfcd85', 3, 'Flow is always random'),
('9c026608-bf87-52aa-b971-85e03b89b14e', '11240394-a12d-5c25-af06-e1a07b66761a', 0, 'Control structures inside other control structures'),
('0ebaadee-0ba9-57f4-8f9d-8bd0da461c4d', '11240394-a12d-5c25-af06-e1a07b66761a', 1, 'Parallel execution'),
('400dd37a-6400-5924-be62-b7aca21bf842', '11240394-a12d-5c25-af06-e1a07b66761a', 2, 'No structure'),
('f6c69e29-8b19-59df-b43b-2499942a756a', '11240394-a12d-5c25-af06-e1a07b66761a', 3, 'Random jumps'),
('ce63855e-4254-57b6-86a9-29abf7556c72', 'b6c59ea8-e672-5b7a-a68a-6c52e8a4a576', 0, 'The loop condition never becomes false'),
('305ba182-e704-544e-ac1b-06bf17361c76', 'b6c59ea8-e672-5b7a-a68a-6c52e8a4a576', 1, 'The loop runs once'),
('2896753a-e4cc-5fab-aaca-184a9ac13bc9', 'b6c59ea8-e672-5b7a-a68a-6c52e8a4a576', 2, 'The loop has no body'),
('987c0f64-929d-50e1-89f4-6569c250ea84', 'b6c59ea8-e672-5b7a-a68a-6c52e8a4a576', 3, 'The loop contains break'),
('bb5cc103-12a0-5d06-b9ae-f46c8ed4973c', '187a4487-bc7d-5ace-9cc2-d4a99e6ce9a8', 0, 'Track iterations'),
('57304ba9-bd99-56f5-b148-2f3544869756', '187a4487-bc7d-5ace-9cc2-d4a99e6ce9a8', 1, 'Encrypt data'),
('75d997ea-b2e2-5aee-982d-4e3e9a19144e', '187a4487-bc7d-5ace-9cc2-d4a99e6ce9a8', 2, 'Handle errors'),
('2cfb7e84-89ee-5a2d-bc2f-200e6bab60fd', '187a4487-bc7d-5ace-9cc2-d4a99e6ce9a8', 3, 'Compress files'),
('54d2fe6e-6b52-5993-835a-f0f6fe9b5fbc', 'e7678b6b-3e56-5b4e-8e3a-4687d5c66e6a', 0, 'Counts iterations'),
('6d7d4313-c3b7-5025-afa5-69cff139f42a', 'e7678b6b-3e56-5b4e-8e3a-4687d5c66e6a', 1, 'Builds up a result across iterations'),
('6ab29c5a-e066-5ea5-a499-4f81540b1d98', 'e7678b6b-3e56-5b4e-8e3a-4687d5c66e6a', 2, 'Exits the loop'),
('49124e8b-4154-5879-9458-327683266a73', 'e7678b6b-3e56-5b4e-8e3a-4687d5c66e6a', 3, 'Terminates the program'),
('28863cea-85e1-56d4-be7c-cd0c817e4906', '784f4385-50d5-50e1-943d-5d56443d7df8', 0, 'Represent algorithm flow visually'),
('1c62c8cb-135b-5dfc-b62a-c1ab2184ad81', '784f4385-50d5-50e1-943d-5d56443d7df8', 1, 'Store data'),
('087df487-a317-5377-8f96-264bb3083601', '784f4385-50d5-50e1-943d-5d56443d7df8', 2, 'Compile programs'),
('51a10095-6740-5aff-b2bf-c46f95951819', '784f4385-50d5-50e1-943d-5d56443d7df8', 3, 'Test performance'),
('53471d33-adca-5696-a39f-e03076ca6025', '65e6a384-7ddb-5102-bf6c-f06159d9500e', 0, 'Process'),
('5b8011f1-f46a-5e78-b114-0c60444f5301', '65e6a384-7ddb-5102-bf6c-f06159d9500e', 1, 'Decision'),
('ed23566e-9edb-5629-b95c-4a6f81ba2f02', '65e6a384-7ddb-5102-bf6c-f06159d9500e', 2, 'Input'),
('4cb4192f-b9bd-5e4d-bbd6-a04cbd83e014', '65e6a384-7ddb-5102-bf6c-f06159d9500e', 3, 'Start/end'),
('59b8fc49-4523-54f1-8fa6-2eaae4031fe0', 'a74b9977-b96d-516d-8069-1eb31894e1e1', 0, 'Decision'),
('34311fdf-ad44-526d-b812-2d8981361099', 'a74b9977-b96d-516d-8069-1eb31894e1e1', 1, 'Process'),
('46347306-b7d1-518c-b84e-571685e74432', 'a74b9977-b96d-516d-8069-1eb31894e1e1', 2, 'Start/end'),
('3836ed91-898b-5cb4-bd00-bc69b00c4434', 'a74b9977-b96d-516d-8069-1eb31894e1e1', 3, 'I/O'),
('118f16fb-0de6-5a78-8431-97d4ee51077b', 'f6b6b7f7-c4d6-575b-961c-c6147989571b', 0, 'Control flow direction'),
('3b5db591-4ed3-5dfa-b9f7-4d7670fca888', 'f6b6b7f7-c4d6-575b-961c-c6147989571b', 1, 'Memory usage'),
('3c4260ef-8905-5da1-a3e0-5c51f67d8efc', 'f6b6b7f7-c4d6-575b-961c-c6147989571b', 2, 'File structure'),
('4b671a29-572c-5ca4-98f2-35ca98dace18', 'f6b6b7f7-c4d6-575b-961c-c6147989571b', 3, 'Data types'),
('3e422c90-5efc-5a5c-9a73-c70c3c1b4293', '8b8bf881-4bdd-52f2-bd8d-6b5356eea919', 0, 'The diamond'),
('1ad75631-e087-5fd6-b221-c704e1b15fa3', '8b8bf881-4bdd-52f2-bd8d-6b5356eea919', 1, 'The rectangle'),
('94262287-3384-593f-aeab-f3bcbba6deea', '8b8bf881-4bdd-52f2-bd8d-6b5356eea919', 2, 'The arrow looping back'),
('67f5a93e-7648-54f8-8aac-a768d85cd913', '8b8bf881-4bdd-52f2-bd8d-6b5356eea919', 3, 'The oval'),
('87397af7-4700-5171-80d5-9aa48499ad8d', '6c41dc54-783d-5668-9c0d-418255dc62c4', 0, 'Rectangle'),
('82516329-5bb8-5c76-b193-0f3be2bd61ee', '6c41dc54-783d-5668-9c0d-418255dc62c4', 1, 'Diamond'),
('f07b3f26-ce09-5769-bdc5-6b88d58363b9', '6c41dc54-783d-5668-9c0d-418255dc62c4', 2, 'Parallelogram'),
('78484649-efcf-5d1c-ae21-c4c3f73717d3', '6c41dc54-783d-5668-9c0d-418255dc62c4', 3, 'Oval'),
('b0c1f720-93f8-5978-a475-3d32900c6a65', 'c4bc950f-6821-5f3d-9f60-ee39231cee8c', 0, '3'),
('9d85761c-e0eb-5fa3-bc72-12b8e76626cc', 'c4bc950f-6821-5f3d-9f60-ee39231cee8c', 1, '5'),
('bbdd5da3-18c9-5e76-880c-9cf62ef46657', 'c4bc950f-6821-5f3d-9f60-ee39231cee8c', 2, '8'),
('4d93eb73-ce98-5b9f-bbc6-229aac028189', 'c4bc950f-6821-5f3d-9f60-ee39231cee8c', 3, 'Nothing'),
('5a4aec7d-7201-5663-a12a-567864316658', '9928aba3-a7c9-5c25-b6a2-88dabfd76ea1', 0, 'big'),
('fa6ec9cf-fb06-5f62-b636-4297fce0b21a', '9928aba3-a7c9-5c25-b6a2-88dabfd76ea1', 1, 'small'),
('759037a4-0c6b-5abd-9bbe-2d2f579b8be5', '9928aba3-a7c9-5c25-b6a2-88dabfd76ea1', 2, 'nothing'),
('1cc2c192-683f-5f03-b223-25e7ce74f7df', '9928aba3-a7c9-5c25-b6a2-88dabfd76ea1', 3, 'error'),
('e52d32b0-baf3-59b8-b37d-bb27e90dfb64', '2f0364d8-b2fe-5fd3-be45-b3bf81a780cf', 0, '2'),
('903b9a85-c219-5aa1-9634-d0d11bdd5d91', '2f0364d8-b2fe-5fd3-be45-b3bf81a780cf', 1, '3'),
('02c11af2-ae16-5865-8ced-1104103e7c4f', '2f0364d8-b2fe-5fd3-be45-b3bf81a780cf', 2, '4'),
('848297cf-5d66-5fc0-8edc-3ab3a9d4c148', '2f0364d8-b2fe-5fd3-be45-b3bf81a780cf', 3, 'Infinite'),
('366a22b1-0733-52bc-aab5-41d9e8fa0354', 'a98f630b-00f6-5446-b2b0-dc27e65b63c4', 0, '4'),
('5634fa79-6dd5-560d-80cc-bb2008529318', 'a98f630b-00f6-5446-b2b0-dc27e65b63c4', 1, '6'),
('51fffc8f-6a27-51d8-afca-ed207df9f6fb', 'a98f630b-00f6-5446-b2b0-dc27e65b63c4', 2, '10'),
('42bffcc8-3db8-5010-bdd4-ca43787c50d1', 'a98f630b-00f6-5446-b2b0-dc27e65b63c4', 3, '16'),
('a48db157-a8c2-59db-9b58-74b309847e02', 'ee4c97d7-8724-5aec-a909-ddb0d242d822', 0, 'Zero times'),
('ff2b4c8f-ffb0-5951-9726-47997ff9e880', 'ee4c97d7-8724-5aec-a909-ddb0d242d822', 1, 'At least once'),
('505165b0-10fe-5bb2-8259-8d9b0744af0b', 'ee4c97d7-8724-5aec-a909-ddb0d242d822', 2, 'Exactly 100 times'),
('4be59d55-88f7-5a69-bc21-4f3904a3d1a2', 'ee4c97d7-8724-5aec-a909-ddb0d242d822', 3, 'Never'),
('dfcc6f8b-2190-59ee-a0b8-6b13ca388a26', 'abad279f-862c-5244-bac7-86ec8d7e3fab', 0, 'Stops after one case'),
('a6f09764-f546-5321-ba7b-7ea77e3a1126', 'abad279f-862c-5244-bac7-86ec8d7e3fab', 1, 'Falls through subsequent cases'),
('2fc5bd1d-90f1-5532-9fa1-ee3dad61f1ef', 'abad279f-862c-5244-bac7-86ec8d7e3fab', 2, 'Repeats cases'),
('78755897-dd71-5c7a-b8e7-4caea16e44a2', 'abad279f-862c-5244-bac7-86ec8d7e3fab', 3, 'Skips all'),
('9dbbe21c-5a0a-5e1e-8539-8c6442b6077d', '97342e0e-98cd-59b4-a9f7-7967d9d6aeac', 0, 'break exits the loop; continue skips the current iteration'),
('71f4572e-3b5f-5585-96b5-74758f3f3458', '97342e0e-98cd-59b4-a9f7-7967d9d6aeac', 1, 'They are the same'),
('d3a7ebbd-7ce9-59fe-8e45-7b834206324a', '97342e0e-98cd-59b4-a9f7-7967d9d6aeac', 2, 'break restarts; continue exits'),
('ebc72a4a-dff3-5d82-a820-c332b01d0a0e', '97342e0e-98cd-59b4-a9f7-7967d9d6aeac', 3, 'Neither affects the loop'),
('2db6c105-689c-55d9-88ca-ab64ef0ba542', 'aa03e69c-f038-5431-8e7f-7d2e0dfd9754', 0, '2'),
('4fc8abf5-9e48-5456-aaef-c4495a1b237c', 'aa03e69c-f038-5431-8e7f-7d2e0dfd9754', 1, '3'),
('5235d8eb-48a1-5530-bf2d-22fef7f2c97b', 'aa03e69c-f038-5431-8e7f-7d2e0dfd9754', 2, '5'),
('31bea259-f1fc-5db1-867d-b17a87d53d4f', 'aa03e69c-f038-5431-8e7f-7d2e0dfd9754', 3, '6'),
('c8f968be-d2e9-5c4a-b111-b64066f34a49', '37871cd9-a6b8-5375-9cbd-29a44c46a88c', 0, '20'),
('aec1f0ce-0ff0-5a7b-b452-a8a19a987515', '37871cd9-a6b8-5375-9cbd-29a44c46a88c', 1, '25'),
('ad55a167-3ce3-5f1a-a8ca-defd4f67a9c3', '37871cd9-a6b8-5375-9cbd-29a44c46a88c', 2, '30'),
('902e2ddd-a3fb-52f0-a3d4-24a84784af93', '37871cd9-a6b8-5375-9cbd-29a44c46a88c', 3, '55'),
('2e367528-b441-5642-b465-1e0a87ac681d', 'df869032-9728-5f23-b700-471ec5acdfcc', 0, '1'),
('55ee1dc0-9960-5d4a-8122-88a3f293dfd4', 'df869032-9728-5f23-b700-471ec5acdfcc', 1, '5'),
('6724fd93-b508-5fbb-b32f-e05d1ded5d48', 'df869032-9728-5f23-b700-471ec5acdfcc', 2, '10'),
('baee5210-c54b-5504-afcc-afe378d2c815', 'df869032-9728-5f23-b700-471ec5acdfcc', 3, '9'),
('be773541-aa20-5e18-ada9-55e68870a701', '83fbe75d-3d03-5dd5-ad43-8ddafa337b87', 0, '1, 2, 3, 4'),
('21983926-f238-5c69-a825-52a9b1499d4e', '83fbe75d-3d03-5dd5-ad43-8ddafa337b87', 1, '4, 5, 6, 7'),
('123f1d4a-5ffb-58cc-9621-043d353bcec4', '83fbe75d-3d03-5dd5-ad43-8ddafa337b87', 2, '7, 8, 9, 10'),
('b337f5cd-3c72-5a65-bfd6-248628b4df42', '83fbe75d-3d03-5dd5-ad43-8ddafa337b87', 3, '10, 11, 12, 13'),
('2e818cb1-da58-5705-b746-da6cada33b51', '8aae8d0d-308e-59a5-b9ce-c2f91d56adfb', 0, 'n'),
('a222a3e2-d162-5ffb-938e-e819a122e18c', '8aae8d0d-308e-59a5-b9ce-c2f91d56adfb', 1, 'n²/2'),
('f2d0f8cd-7e9b-5141-af0d-a9aa45595ad3', '8aae8d0d-308e-59a5-b9ce-c2f91d56adfb', 2, 'n(n+1)/2'),
('97ae390d-622f-5508-aee3-c8f5dacd7737', '8aae8d0d-308e-59a5-b9ce-c2f91d56adfb', 3, 'n²'),
('f757a8a9-c981-54a9-a402-4de8d148df7b', 'abe4ac8b-8160-5284-8bc2-a79972b7c1b3', 0, '6'),
('37ad6566-c89e-5cc7-9665-5072c0b099b0', 'abe4ac8b-8160-5284-8bc2-a79972b7c1b3', 1, '8'),
('6839ce45-d57c-5559-a4c8-4e08591efc9d', 'abe4ac8b-8160-5284-8bc2-a79972b7c1b3', 2, '9'),
('9bad0e15-c02c-5117-afda-72bb5cf4e691', 'abe4ac8b-8160-5284-8bc2-a79972b7c1b3', 3, '16'),
('890d19fb-b94d-58d7-8c08-78055c0ace5d', '8105d4ad-8cd1-5f86-a71b-8dd20549691b', 0, 'log n'),
('e7072b4f-becf-5c55-85c1-3f7d23e7205b', '8105d4ad-8cd1-5f86-a71b-8dd20549691b', 1, 'n/2'),
('d16a2b01-7c2f-5b57-a0f7-fcadbf9bd9dd', '8105d4ad-8cd1-5f86-a71b-8dd20549691b', 2, 'n'),
('bd829106-07cd-5149-aad6-7ab3623926e7', '8105d4ad-8cd1-5f86-a71b-8dd20549691b', 3, '2ⁿ'),
('ff86de37-6e41-5cbd-9e9d-938725b18dbf', '143a58ed-f8a1-54b1-b257-cd78a0f430d1', 0, 'min is unchanged'),
('690a214e-9dda-5d20-bf04-85dbfa2c47f6', '143a58ed-f8a1-54b1-b257-cd78a0f430d1', 1, 'min equals the smallest of a[0..k+1]'),
('bc8cf77a-2f73-528d-8a5d-e6407796b940', '143a58ed-f8a1-54b1-b257-cd78a0f430d1', 2, 'min decreases by 1'),
('8653a4d4-e747-535d-ac13-d42662a4a6a2', '143a58ed-f8a1-54b1-b257-cd78a0f430d1', 3, 'min equals a[0]'),
('ff601dda-4c10-55ff-a103-4b26769f8d21', '504e6340-cc26-5009-9ead-8bb02e844f9d', 0, 'for i=0; i<=n; i++ over an array of size n'),
('4f22dd22-d354-5596-8cd6-4535f9ac7748', '504e6340-cc26-5009-9ead-8bb02e844f9d', 1, 'for i=0; i<n; i++'),
('b7bae5f7-bd10-53b5-9c9f-1336b97a9558', '504e6340-cc26-5009-9ead-8bb02e844f9d', 2, 'while n>0: n--'),
('032e85d2-ef2c-5da8-8028-dceffd60177f', '504e6340-cc26-5009-9ead-8bb02e844f9d', 3, 'do-while on n>0'),
('fb9ad1d1-598c-504c-a99d-6bd95c954e6d', '082ea16a-26ac-59b3-ac48-db0278096a49', 0, '1'),
('4b76be38-976f-569e-8a3a-7fe837fc4971', '082ea16a-26ac-59b3-ac48-db0278096a49', 1, '2'),
('9189199e-863b-5d76-9444-3397d2430dde', '082ea16a-26ac-59b3-ac48-db0278096a49', 2, '4'),
('716ab89b-25ce-5688-bbc1-f14cfd1cef9b', '082ea16a-26ac-59b3-ac48-db0278096a49', 3, '8'),
('1abd3e8c-7d91-55bd-bbd8-fbd467a0bf63', 'b1ba8302-97f9-55a2-8946-63f103977fb1', 0, '2 bits'),
('c428906c-00af-50eb-99f3-c351eab31908', 'b1ba8302-97f9-55a2-8946-63f103977fb1', 1, '4 bits'),
('42857a86-a220-525e-b693-8d096a8bd680', 'b1ba8302-97f9-55a2-8946-63f103977fb1', 2, '8 bits'),
('7a19fb68-641c-55f4-94ba-b3ce5d02dee3', 'b1ba8302-97f9-55a2-8946-63f103977fb1', 3, '16 bits'),
('c3251b33-8bb5-5238-b9f9-91e2c34aeae8', '50689e12-6638-50e8-a78c-16974cc3e7d7', 0, '2'),
('129c814d-b926-5a45-b5e5-cef75bd66546', '50689e12-6638-50e8-a78c-16974cc3e7d7', 1, '4'),
('69fc8077-15db-5d86-931b-6ef4fadfb15b', '50689e12-6638-50e8-a78c-16974cc3e7d7', 2, '8'),
('39564e82-14f7-5ee6-9e03-ff9a602f0c77', '50689e12-6638-50e8-a78c-16974cc3e7d7', 3, '16'),
('95541344-b514-52e4-99c6-b14591f9468e', '5ccefa6c-d90b-5b99-8086-1426a2d4f3dd', 0, '2'),
('eef48c89-a191-5deb-9734-2f7010d3d7ce', '5ccefa6c-d90b-5b99-8086-1426a2d4f3dd', 1, '8'),
('58edca3a-b2ea-528b-8a10-48b82e0657c1', '5ccefa6c-d90b-5b99-8086-1426a2d4f3dd', 2, '10'),
('e877c4b0-2a32-5e6c-86f3-d9b8fce7f14c', '5ccefa6c-d90b-5b99-8086-1426a2d4f3dd', 3, '16'),
('d128996b-eb70-53b1-bb81-5151583933e8', '3e02404e-f112-52f8-9e99-280a8f655c22', 0, '7'),
('d1146d55-0075-55aa-9168-48651d90f46a', '3e02404e-f112-52f8-9e99-280a8f655c22', 1, '8'),
('1f2ab81d-5dd4-545f-b424-03e5da3f028e', '3e02404e-f112-52f8-9e99-280a8f655c22', 2, '15'),
('9097d599-cb07-59ca-9970-1400ff57ea11', '3e02404e-f112-52f8-9e99-280a8f655c22', 3, '16'),
('539e6cdf-49bb-5a7a-a39d-edbbe72e36a5', '0b34407e-c8e4-5d6b-82f9-4a229bad22d4', 0, '8'),
('6844ca6e-a08f-5c40-96b9-4c9834c63dcd', '0b34407e-c8e4-5d6b-82f9-4a229bad22d4', 1, '9'),
('d1493973-2338-5dd2-9e87-0a72f2227fb9', '0b34407e-c8e4-5d6b-82f9-4a229bad22d4', 2, '10'),
('4f500af4-88c1-5077-b5bc-c54af94c4a3e', '0b34407e-c8e4-5d6b-82f9-4a229bad22d4', 3, '11'),
('99503011-d97f-5899-a87b-f32142baf74a', '802f89a4-c4c7-5670-aadd-94c3f072d049', 0, 'Opinions'),
('b28f69d6-3ece-5fbd-b5f1-1f43aadd0967', '802f89a4-c4c7-5670-aadd-94c3f072d049', 1, 'Recorded observations or facts'),
('6a692154-5d1a-5557-aacb-465accc96f96', '802f89a4-c4c7-5670-aadd-94c3f072d049', 2, 'Conclusions'),
('c1fd9217-780f-5821-b302-64f3c664e19e', '802f89a4-c4c7-5670-aadd-94c3f072d049', 3, 'Hypotheses'),
('5213f8c5-2de2-571c-ba63-53274cdd5de5', '1ced8320-21a1-5edf-99de-a4468c371653', 0, 'Raw and unprocessed'),
('2b480613-be7d-58ce-a3cb-441633c5a247', '1ced8320-21a1-5edf-99de-a4468c371653', 1, 'Data interpreted in context'),
('efe7f577-cbaa-55ef-8260-b9bd3fb35e3b', '1ced8320-21a1-5edf-99de-a4468c371653', 2, 'Always numeric'),
('3c4f1a73-f454-5511-a97b-9f270909a76f', '1ced8320-21a1-5edf-99de-a4468c371653', 3, 'Unreliable'),
('4e915812-05d6-5299-b6b1-45d9bbfde083', 'fe481f30-83af-504e-89e0-e2125866b1c4', 0, 'A field'),
('c157c479-74b1-583f-bbf4-51d4a6cb61d5', 'fe481f30-83af-504e-89e0-e2125866b1c4', 1, 'A record'),
('2ffd0f06-a134-5a16-b12b-ed5da51418e5', 'fe481f30-83af-504e-89e0-e2125866b1c4', 2, 'A column header'),
('d856d41e-b066-5a16-9c72-41b29cfec7ec', 'fe481f30-83af-504e-89e0-e2125866b1c4', 3, 'A formula'),
('da23f88b-1080-5651-bce9-57fc7536d280', '377c4e5c-cf51-5bc4-8906-0a2977ded137', 0, 'Middle value'),
('85714224-cede-58a0-8342-5d09bc0918f2', '377c4e5c-cf51-5bc4-8906-0a2977ded137', 1, 'Most frequent value'),
('2f467db5-afca-55d7-8daf-7232f83b758e', '377c4e5c-cf51-5bc4-8906-0a2977ded137', 2, 'Sum divided by count'),
('15c702ef-139c-5e86-b8da-8c3540f28a72', '377c4e5c-cf51-5bc4-8906-0a2977ded137', 3, 'Max minus min'),
('e25532c6-55eb-5a42-964b-46dd0a067f79', '23ea5adb-dc08-5841-865c-a2b402614a8a', 0, 'Average value'),
('d0345e3e-89c4-5458-bc53-e37aba2afbd7', '23ea5adb-dc08-5841-865c-a2b402614a8a', 1, 'The middle value in ordered data'),
('d6184e5c-1f38-5c00-b08b-68af5ede0f6f', '23ea5adb-dc08-5841-865c-a2b402614a8a', 2, 'The most frequent value'),
('cd3a477e-7249-5255-be7f-abc289ee6e56', '23ea5adb-dc08-5841-865c-a2b402614a8a', 3, 'Max minus min'),
('c68799f3-ff39-5d26-b479-352e8b75943d', '5874525b-7623-566b-a648-ca609c38069b', 0, 'The most frequent value'),
('9b6d9624-d1cb-551e-beaa-26a0c9990ae2', '5874525b-7623-566b-a648-ca609c38069b', 1, 'The middle value'),
('e679d4c7-852e-5a9a-bf61-8b048758e22a', '5874525b-7623-566b-a648-ca609c38069b', 2, 'The average'),
('ae7f9edb-ba4d-53cb-9504-ea613fda057a', '5874525b-7623-566b-a648-ca609c38069b', 3, 'The range'),
('9018cc67-55ff-5ccc-8ee9-48bdb2b1d3f3', '37941726-1240-5e4e-b749-5380f8ac24d3', 0, 'Average'),
('aee7d7c3-6289-53dc-bd7c-256bce97a552', '37941726-1240-5e4e-b749-5380f8ac24d3', 1, 'Max minus min'),
('824c9398-616c-518d-b463-b5294a8ba1c2', '37941726-1240-5e4e-b749-5380f8ac24d3', 2, 'Middle value'),
('05447302-ae04-51b1-b061-c06afdb01de5', '37941726-1240-5e4e-b749-5380f8ac24d3', 3, 'Most frequent value'),
('e826f835-d76d-5720-aa71-80fa0e7a68b8', 'a2f71e92-9ca4-5b43-883b-ab0e92155733', 0, 'Showing continuous trends'),
('ec56ed0f-9542-51fc-b8ee-35b9e6388c72', 'a2f71e92-9ca4-5b43-883b-ab0e92155733', 1, 'Comparing categories'),
('25c4eecf-1ace-54a5-927d-7e8537b07e7e', 'a2f71e92-9ca4-5b43-883b-ab0e92155733', 2, 'Showing parts of a whole'),
('155321a1-114b-5b7d-bb23-68cdc54ea253', 'a2f71e92-9ca4-5b43-883b-ab0e92155733', 3, 'Showing correlation'),
('da675742-9a81-54b1-b107-21264554962d', '7c993e7a-2a76-5648-838d-2c5c0f3d9ca3', 0, 'Comparing categories'),
('8c8524ac-b51d-5f30-8d8f-5601224acae5', '7c993e7a-2a76-5648-838d-2c5c0f3d9ca3', 1, 'Showing change over time'),
('a513f7f9-1faf-5f7c-99cd-c2f9853bb201', '7c993e7a-2a76-5648-838d-2c5c0f3d9ca3', 2, 'Showing parts of a whole'),
('065f8257-66ff-59f2-9307-c373365307d2', '7c993e7a-2a76-5648-838d-2c5c0f3d9ca3', 3, 'Showing spatial data'),
('4763775d-fc00-5bf3-b4d5-75a295594178', '52ddfeb6-543c-5864-958d-1c4609f57568', 0, 'Trends over time'),
('92dbed6f-2ec7-5604-8948-c1844d607388', '52ddfeb6-543c-5864-958d-1c4609f57568', 1, 'Parts of a whole'),
('6337fbb2-579a-5aac-b838-98f321fc0d6b', '52ddfeb6-543c-5864-958d-1c4609f57568', 2, 'Correlation'),
('3632b639-f217-5a72-9f9d-358deea90b76', '52ddfeb6-543c-5864-958d-1c4609f57568', 3, 'Precise comparisons'),
('9e6329d3-dc57-55fb-990d-d2147b45898c', '5e0602f2-f634-522d-a182-3035da0367b6', 0, 'Color names'),
('c48c7c84-b50d-5ef7-83b1-7fa1173fc472', '5e0602f2-f634-522d-a182-3035da0367b6', 1, 'Height in cm'),
('b64335d1-59bb-5760-8250-094d82ce4d8c', '5e0602f2-f634-522d-a182-3035da0367b6', 2, 'Customer feedback text'),
('7381c97c-7d71-55a2-92a2-b2ab98082f8f', '5e0602f2-f634-522d-a182-3035da0367b6', 3, 'Eye color'),
('472b3152-be22-5241-aa07-1ecca3cf9c7e', '946b6a27-b82d-5c05-915f-20d76f6d5a10', 0, 'The whole group'),
('291bc98c-6a53-5145-b603-cf28e13010ec', '946b6a27-b82d-5c05-915f-20d76f6d5a10', 1, 'A subset of the group'),
('73e6abfb-0a55-57e4-b279-b26d13d2fafd', '946b6a27-b82d-5c05-915f-20d76f6d5a10', 2, 'Always larger'),
('551eba10-d22f-58c5-88ee-afc4358f6933', '946b6a27-b82d-5c05-915f-20d76f6d5a10', 3, 'Imaginary'),
('9aa03fab-7a15-53da-b42d-fe1e5bab5ece', '3db8bab5-0995-5f32-b622-1dcad0561946', 0, '5'),
('33e3a211-2535-5eac-b44b-42342875ec55', '3db8bab5-0995-5f32-b622-1dcad0561946', 1, '7'),
('ce39a0fd-c832-5da0-9e73-6e1b736e2e55', '3db8bab5-0995-5f32-b622-1dcad0561946', 2, '9'),
('1c6cca76-2ceb-5b1f-833f-65d6cca2d5fd', '3db8bab5-0995-5f32-b622-1dcad0561946', 3, '11'),
('23f23a1d-d4cb-51ea-95e1-281f3d52da61', 'bd74e949-9cf4-51b1-9349-6d12af6e7b27', 0, '2'),
('d92b1e83-ea51-5e77-a3e3-43647cb62475', 'bd74e949-9cf4-51b1-9349-6d12af6e7b27', 1, '2.5'),
('387b15ba-fa6a-5dea-8a5d-d59a5b57eb78', 'bd74e949-9cf4-51b1-9349-6d12af6e7b27', 2, '3'),
('de5bf5d0-0aad-5eac-b4ab-47ce5b26f2d5', 'bd74e949-9cf4-51b1-9349-6d12af6e7b27', 3, '3.5'),
('c47e2c74-d947-5dec-af1d-8e6aaebc27d3', 'f275d98c-569f-57c2-8fb0-075e272a1baf', 0, 'Median'),
('57a58219-c151-5e28-9d7c-32d23039bba9', 'f275d98c-569f-57c2-8fb0-075e272a1baf', 1, 'Mode'),
('ba615637-ec44-5dbe-a165-d49cea7075a9', 'f275d98c-569f-57c2-8fb0-075e272a1baf', 2, 'Mean'),
('929e0d73-cbff-5365-9b1f-6acf8e217c59', 'f275d98c-569f-57c2-8fb0-075e272a1baf', 3, 'Range unaffected'),
('555ce8e7-98fd-5e54-aa4d-d79b819135f3', '796f039e-68a9-5969-873f-89b683c265b1', 0, 'One causes the other'),
('5095a94c-168c-54c1-adc4-accabb9c4f5c', '796f039e-68a9-5969-873f-89b683c265b1', 1, 'They vary together, but causation is not established'),
('e0244e05-abdf-5b4a-8ed7-08c8f2ec0f49', '796f039e-68a9-5969-873f-89b683c265b1', 2, 'They are always equal'),
('675c13da-75c6-5967-aeb3-8f5b81604f24', '796f039e-68a9-5969-873f-89b683c265b1', 3, 'A third variable is impossible'),
('08bea0c8-2b61-5940-9c2d-bfae6f793cac', '15e16b3a-94d6-54c3-bddb-eb3038384dc3', 0, 'Removing duplicate rows and fixing inconsistent values'),
('1419c7e2-f166-5461-bd64-7a86c8ba235e', '15e16b3a-94d6-54c3-bddb-eb3038384dc3', 1, 'Adding more data blindly'),
('04c2e411-9991-5f14-a64d-193b366958cf', '15e16b3a-94d6-54c3-bddb-eb3038384dc3', 2, 'Creating charts'),
('c1aa5518-0345-5bda-b3b3-43c475cecd87', '15e16b3a-94d6-54c3-bddb-eb3038384dc3', 3, 'Deleting the dataset'),
('9ef82b18-3d89-5b73-91b0-7312f93d288b', 'deba304f-7d01-5171-ad22-93552a2c0e5e', 0, 'Sample size is too small'),
('70617cd1-7a6a-513f-aa4f-149e9185121c', 'deba304f-7d01-5171-ad22-93552a2c0e5e', 1, 'The sample over-represents luxury shoppers'),
('1d5bb842-a2db-5fef-8fdf-86d0e6169013', 'deba304f-7d01-5171-ad22-93552a2c0e5e', 2, 'Shoppers are always dishonest'),
('e8118c7f-b4e6-5e1e-b850-d1b9754d756b', 'deba304f-7d01-5171-ad22-93552a2c0e5e', 3, 'Malls are always empty'),
('682167d7-db78-5ae4-8ab3-1e5fa62f4eee', '44344d7e-02e5-53d6-b459-b92350dfbd1f', 0, '0.03'),
('ddad1237-2e23-51d3-bcbd-3b7b78a1fe89', '44344d7e-02e5-53d6-b459-b92350dfbd1f', 1, '0.30'),
('a945becd-57aa-5429-a3a5-13345855b5e6', '44344d7e-02e5-53d6-b459-b92350dfbd1f', 2, '3.0'),
('1f5bbde0-2b05-51bf-b6e6-afcc44407a37', '44344d7e-02e5-53d6-b459-b92350dfbd1f', 3, '30'),
('d10c5e94-8165-5bb1-a3ed-7ea26dbeaa71', 'eb709e7e-0142-58c5-8ee0-08b751ec574f', 0, 'Random error'),
('ebef9975-11ef-559b-9c52-2db59d33066a', 'eb709e7e-0142-58c5-8ee0-08b751ec574f', 1, 'Simpson''s paradox'),
('e4c61078-a351-5dee-8d71-f7e12715c624', 'eb709e7e-0142-58c5-8ee0-08b751ec574f', 2, 'Reporting bias'),
('35d107bc-f2fd-5c23-b347-24846bb5f727', 'eb709e7e-0142-58c5-8ee0-08b751ec574f', 3, 'Insufficient sample size'),
('a86c5cf7-6752-5a45-88b0-b4bb610705f9', 'b854d63d-ab73-56a8-9b22-52844d42c1b3', 0, 'Self-selection and exclusion of non-internet users'),
('c33a29d8-55c7-5c4e-99de-63ddec6dd635', 'b854d63d-ab73-56a8-9b22-52844d42c1b3', 1, 'Perfect representativeness'),
('e816cad1-80df-5932-87e3-966bf33bab7c', 'b854d63d-ab73-56a8-9b22-52844d42c1b3', 2, 'Random sampling'),
('3a204be8-4abe-5d61-b693-f6cae27965b9', 'b854d63d-ab73-56a8-9b22-52844d42c1b3', 3, 'Complete absence of bias'),
('a287bb49-901d-5f07-9fb3-901c83241b9e', 'a3c7ad0f-1e99-53e3-a48e-d38bad21637b', 0, 'Bar charts cannot use such axes'),
('da92b1f7-c011-518d-9a07-1f6337e1294a', 'a3c7ad0f-1e99-53e3-a48e-d38bad21637b', 1, 'Small differences appear exaggerated'),
('1f0e3a67-d83b-5fa5-ac72-56af57c8b2cc', 'a3c7ad0f-1e99-53e3-a48e-d38bad21637b', 2, 'It increases sample size'),
('1f9c8dc5-70f1-56dc-b6d2-9e110b01c68f', 'a3c7ad0f-1e99-53e3-a48e-d38bad21637b', 3, 'It removes outliers'),
('293369f3-8ecd-5fee-a064-3b1bbca5515a', 'c8d77477-a10c-5d02-bfe5-858225041bfa', 0, 'Copying an existing solution'),
('c99e27a6-ec2c-5cfb-b623-ef05a1b26171', 'c8d77477-a10c-5d02-bfe5-858225041bfa', 1, 'Generating novel and useful ideas'),
('29656116-1256-5d7d-b78f-1408715bc4ad', 'c8d77477-a10c-5d02-bfe5-858225041bfa', 2, 'Ignoring constraints'),
('c40e938c-7ec4-573a-8acd-98224048fb79', 'c8d77477-a10c-5d02-bfe5-858225041bfa', 3, 'Random guessing'),
('5f3cc6a6-71ae-56b5-bf44-7ff5dfb7b5bb', 'c652d4b7-5dda-5a06-bc1e-b1f63997b914', 0, 'Ideas are judged immediately'),
('401f0efd-a59f-52c8-b6db-d0794d3a2739', 'c652d4b7-5dda-5a06-bc1e-b1f63997b914', 1, 'Ideas flow freely without early criticism'),
('0997f8da-ca32-5f15-ba0c-348185e8d004', 'c652d4b7-5dda-5a06-bc1e-b1f63997b914', 2, 'Only one person speaks'),
('5c7bc38e-aaac-5166-9111-99e7399f89fd', 'c652d4b7-5dda-5a06-bc1e-b1f63997b914', 3, 'No ideas are recorded'),
('007b8833-6d1a-54e5-8853-96c996c7a025', '6cd5d269-7007-5ce1-8dc2-f67882543794', 0, 'Step-by-step logic'),
('f5e4228d-20f4-5cf3-afc0-1b4bceab1002', '6cd5d269-7007-5ce1-8dc2-f67882543794', 1, 'Approaching problems from unusual angles'),
('eb6b22a9-132f-5192-b517-2c8ab8634df9', '6cd5d269-7007-5ce1-8dc2-f67882543794', 2, 'Memorising rules'),
('c7f8f92b-3148-5802-abd9-fb0d8b29c046', '6cd5d269-7007-5ce1-8dc2-f67882543794', 3, 'Repeating familiar steps'),
('2fe74aca-9b1f-555e-9533-0d7d94a16782', '9fdedd33-b5f1-5059-ae7c-c6fff6d30865', 0, 'Pick one answer quickly'),
('c6761624-deb5-5c27-b107-173e1335dd07', '9fdedd33-b5f1-5059-ae7c-c6fff6d30865', 1, 'Generate many possible answers'),
('03022a75-d602-5e50-9430-9fe5e3fe8b2a', '9fdedd33-b5f1-5059-ae7c-c6fff6d30865', 2, 'Avoid variation'),
('c0337e1c-f27e-5ad1-97a6-7d570094376f', '9fdedd33-b5f1-5059-ae7c-c6fff6d30865', 3, 'Copy a plan'),
('31e8f792-83ab-5ed8-8bac-dc51863f2692', '9a6a2fde-235e-5dc9-836d-7f9763c82a32', 0, 'Expand options'),
('9d8e3f13-ceba-591a-883c-a21dc513e3a7', '9a6a2fde-235e-5dc9-836d-7f9763c82a32', 1, 'Narrow down to the best solution'),
('b6b116b5-c417-5287-b311-f75298e1073d', '9a6a2fde-235e-5dc9-836d-7f9763c82a32', 2, 'Ignore criteria'),
('b8cc3ea0-a083-5fdd-81a0-386b7fd042ba', '9a6a2fde-235e-5dc9-836d-7f9763c82a32', 3, 'Brainstorm endlessly'),
('54a9f87d-cb82-53ab-bb10-2fa644b6e244', 'ed8fcf66-451c-5c21-b47a-e558068e42bf', 0, 'A programming language'),
('a66856d4-19be-559c-bc65-8c416128418f', 'ed8fcf66-451c-5c21-b47a-e558068e42bf', 1, 'A checklist of creative prompts (Substitute, Combine, Adapt, Modify, Put to other use, Eliminate, Reverse)'),
('c2eac498-d058-5e95-a9ee-f91ec4ec6d6e', 'ed8fcf66-451c-5c21-b47a-e558068e42bf', 2, 'A data format'),
('af85a3ad-92e4-5842-bf8c-b90713998af7', 'ed8fcf66-451c-5c21-b47a-e558068e42bf', 3, 'A network protocol'),
('a6251097-c49c-5c2a-9e7c-9f0f32c8d05b', 'e7450111-e9c1-5e94-9962-4c69fd167cde', 0, 'Are always invalid'),
('fd01203d-84ee-5c82-af4e-478873967172', 'e7450111-e9c1-5e94-9962-4c69fd167cde', 1, 'Open up alternative scenarios'),
('eae60168-6bb6-5446-82cd-507b9e4bc2e4', 'e7450111-e9c1-5e94-9962-4c69fd167cde', 2, 'Stop creativity'),
('c492d08b-b2c7-5765-a956-88f8aa3a7a11', 'e7450111-e9c1-5e94-9962-4c69fd167cde', 3, 'Replace testing'),
('aedad192-9d2e-5972-a798-122e9671a9e5', '976ac934-1773-52a4-bd0f-a6632f0bf8f3', 0, 'Random guessing'),
('6a68ab54-0f5c-5b95-9598-f0e92f9a7d8b', '976ac934-1773-52a4-bd0f-a6632f0bf8f3', 1, 'Transferring a solution structure from a similar problem'),
('62e53841-95ec-51ef-ab30-1e1ed5f86973', '976ac934-1773-52a4-bd0f-a6632f0bf8f3', 2, 'Copying verbatim'),
('76f2ab31-a562-57f8-9135-4fa1914127bd', '976ac934-1773-52a4-bd0f-a6632f0bf8f3', 3, 'Ignoring prior cases'),
('85409918-216e-5321-b832-6b0380f7668c', '2066ec49-0c2f-5587-9dfe-f484e3916796', 0, 'Doing it once'),
('8fca69d9-9fd8-5e20-a3b7-39a310e9efb8', '2066ec49-0c2f-5587-9dfe-f484e3916796', 1, 'Cycles of prototyping and refinement'),
('41da32e6-240d-5aba-9ce6-ed02cc409625', '2066ec49-0c2f-5587-9dfe-f484e3916796', 2, 'Ignoring feedback'),
('c62271c7-35af-5fca-a058-7754ed562566', '2066ec49-0c2f-5587-9dfe-f484e3916796', 3, 'Freezing requirements'),
('1c3d8694-c579-5322-8cac-b93915661e01', '57ed0adf-2e00-5e62-bb6f-e36fb91d2ca7', 0, 'Replaces final design'),
('f74cf9a7-e9a9-50b5-8894-45313f19e986', '57ed0adf-2e00-5e62-bb6f-e36fb91d2ca7', 1, 'Makes ideas tangible for testing and feedback'),
('4c2b3d59-08c7-5e76-b37a-a80a4f6f9d4d', '57ed0adf-2e00-5e62-bb6f-e36fb91d2ca7', 2, 'Prevents change'),
('f51938e4-a091-509e-b050-482a991d6aa1', '57ed0adf-2e00-5e62-bb6f-e36fb91d2ca7', 3, 'Is always expensive'),
('964bc2b0-5982-5ae7-84e4-33a929668761', 'df74b634-ad87-5959-a7c6-b137a4963b54', 0, 'Eliminate all choices'),
('4680ef3b-bab7-56d6-b27d-d4a6de011558', 'df74b634-ad87-5959-a7c6-b137a4963b54', 1, 'Force focus and novel solutions'),
('8c33e303-46bb-5f4f-b376-9f3df50fe735', 'df74b634-ad87-5959-a7c6-b137a4963b54', 2, 'Are always bad'),
('b2764c8c-f2a0-51fe-9003-4a8fa0c55c6b', 'df74b634-ad87-5959-a7c6-b137a4963b54', 3, 'Replace problems'),
('28debe28-f00b-5c7d-ae49-8cd0a2617882', '7fda250c-e697-5bc9-bc33-210c32d3c0cc', 0, 'Solving it exactly as stated'),
('4468bcef-fdb5-5bbe-91d6-e47c18044710', '7fda250c-e697-5bc9-bc33-210c32d3c0cc', 1, 'Changing the perspective or description of the problem'),
('89214981-9e63-58e3-a3b0-7d78eaeb1c61', '7fda250c-e697-5bc9-bc33-210c32d3c0cc', 2, 'Deleting the problem'),
('28b6c516-c011-5d0d-96d1-b9c66e917a16', '7fda250c-e697-5bc9-bc33-210c32d3c0cc', 3, 'Ignoring users'),
('5b1022ef-438c-5b29-9568-d7bfa3e8a36d', '6ef3079f-2eed-57b0-ad27-65685b61914c', 0, 'Make it heavier'),
('23a6cb65-98e7-5c89-b25f-d5ed8e1c3671', '6ef3079f-2eed-57b0-ad27-65685b61914c', 1, 'Add a pen holder and calendar'),
('16df73d6-ba13-513d-a487-b4a2424d2265', '6ef3079f-2eed-57b0-ad27-65685b61914c', 2, 'Remove all pages'),
('9d5ceb18-8844-5ea8-ac59-e661ca4a7660', '6ef3079f-2eed-57b0-ad27-65685b61914c', 3, 'Increase the price'),
('39f2b84b-6aa4-5052-9e3b-cb380ce7ac8b', 'b6563e16-021b-5d9d-8878-c216db85dca6', 0, 'Building wider roads'),
('6eb774aa-df3a-5e78-a9b9-e1379532b945', 'b6563e16-021b-5d9d-8878-c216db85dca6', 1, 'Recognising that the goal is mobility, not roads, and considering transit and remote work'),
('877737d9-fe64-5fc6-bf60-df950d1dca25', 'b6563e16-021b-5d9d-8878-c216db85dca6', 2, 'Reducing speed limits'),
('166662af-17a1-59a3-bb3b-bef987e55d7a', 'b6563e16-021b-5d9d-8878-c216db85dca6', 3, 'Adding tolls'),
('37cc3613-f4f7-5119-8f6e-5c07a5d8f5da', 'df86559b-f6fa-586a-82e9-bf16c43f13da', 0, 'Considering only your own view'),
('1eae809b-ec83-5861-8e5f-7edcf5b0067a', 'df86559b-f6fa-586a-82e9-bf16c43f13da', 1, 'Examining a problem from several stakeholder views'),
('f77d17d4-e520-50e4-84f9-ec9c93c2b1c5', 'df86559b-f6fa-586a-82e9-bf16c43f13da', 2, 'Repeating the same view'),
('64a6d9ca-bf06-5469-9386-6030cdb170a8', 'df86559b-f6fa-586a-82e9-bf16c43f13da', 3, 'Ignoring users'),
('3d22f539-8ef9-5949-b144-d70c29f78a43', '043c50b8-9dd7-5762-aa2b-08bcd6a4c6e1', 0, 'Direct copy'),
('83145c42-43a0-5eaf-8ae0-a5fdbad9ac84', '043c50b8-9dd7-5762-aa2b-08bcd6a4c6e1', 1, 'Analogical transfer'),
('1d80dffa-f35d-5ce1-ab75-7e122cd2b3c6', '043c50b8-9dd7-5762-aa2b-08bcd6a4c6e1', 2, 'Random guess'),
('bda3d95d-0a67-5487-b078-fe1086079127', '043c50b8-9dd7-5762-aa2b-08bcd6a4c6e1', 3, 'Irrelevant')
ON CONFLICT (id) DO UPDATE SET
  option_text = EXCLUDED.option_text;

INSERT INTO question_options (id, question_id, option_order, option_text)
VALUES
('bc6ed38b-f3ae-5096-9d5e-7c00be9395f0', '34442cf0-49a4-54c5-ad36-9d64792c6641', 0, 'Ignore it'),
('8c8424be-11c9-5acd-bf8b-adcce97c7412', '34442cf0-49a4-54c5-ad36-9d64792c6641', 1, 'Focus efforts on a narrowly-defined, high-impact feature'),
('f877060b-8781-5c39-a97b-e3584788c0f1', '34442cf0-49a4-54c5-ad36-9d64792c6641', 2, 'Cancel the project'),
('dfad8dac-e801-565d-ad06-65c6b125f527', '34442cf0-49a4-54c5-ad36-9d64792c6641', 3, 'Hire outside the budget'),
('5cb4242f-0716-5409-b331-8ac687278861', '9d03b886-4285-53c8-baf9-39c898b09d8b', 0, 'Criticise ideas immediately'),
('db1ca18d-83a3-52c5-8fce-c368e285ad41', '9d03b886-4285-53c8-baf9-39c898b09d8b', 1, 'Quantity before quality, defer judgement'),
('d861788c-f11e-5260-98d1-2c1c120e0840', '9d03b886-4285-53c8-baf9-39c898b09d8b', 2, 'Only leaders contribute'),
('7d120e14-bddd-51b2-854d-1f8bd4e358b2', '9d03b886-4285-53c8-baf9-39c898b09d8b', 3, 'Write down only one idea'),
('cc02c5bb-65c5-5a70-affb-9bcd49ae25e4', 'c13d2a87-240a-55ef-8a53-b107e566d238', 0, 'Uses only divergent thinking'),
('92f27d8c-d35e-5aef-9831-1adb5662a2e9', 'c13d2a87-240a-55ef-8a53-b107e566d238', 1, 'Alternates divergent then convergent phases'),
('7461a802-9314-56f6-8d24-ee0e0628bd89', 'c13d2a87-240a-55ef-8a53-b107e566d238', 2, 'Avoids evaluation'),
('03d62980-730f-559d-bec7-79d364e9665d', 'c13d2a87-240a-55ef-8a53-b107e566d238', 3, 'Skips prototyping'),
('50094098-7b83-5333-8870-806ca845fa81', 'd80e3b96-5269-5070-8171-54a898a7c377', 0, 'Choose it because it is novel'),
('b5a34dc5-d034-5b6f-b5ab-0983a9765445', 'd80e3b96-5269-5070-8171-54a898a7c377', 1, 'Weigh novelty against maintainability and total cost'),
('586ea4fa-10bf-5107-b181-9b6474b12861', 'd80e3b96-5269-5070-8171-54a898a7c377', 2, 'Reject novelty entirely'),
('4613cfec-c174-59e6-9b2c-6c4c4c1886b4', 'd80e3b96-5269-5070-8171-54a898a7c377', 3, 'Ignore maintenance'),
('3259c4a8-7ec5-5ade-833e-7f309befe6c9', 'df6b0103-6761-5a7a-99a7-56d21b009db7', 0, 'Outsourcing'),
('e650aa57-d109-5a52-9f44-48df01b9ded6', 'df6b0103-6761-5a7a-99a7-56d21b009db7', 1, 'An innovation lab or skunkworks'),
('5e3f478d-c961-5852-8581-35cd0bac1703', 'df6b0103-6761-5a7a-99a7-56d21b009db7', 2, 'A monopoly'),
('96ef5d9b-1e11-5ef1-9fe3-60b43e2dfc95', 'df6b0103-6761-5a7a-99a7-56d21b009db7', 3, 'A regression'),
('4038b615-ee15-5944-a1ba-a49fc1f16d13', 'd0b6fc09-dfb4-50e2-a7bf-7ba54e5a2b0b', 0, 'When the first good idea appears'),
('2d36da0a-f2cd-5f63-89b2-c8e540127180', 'd0b6fc09-dfb4-50e2-a7bf-7ba54e5a2b0b', 1, 'When the marginal value of new ideas drops below the cost of delay'),
('8538b740-f31d-5960-a076-bb4ebe163ea8', 'd0b6fc09-dfb4-50e2-a7bf-7ba54e5a2b0b', 2, 'After a fixed 5 minutes'),
('ef8990c9-1fd3-50bb-9b51-df201c1175fe', 'd0b6fc09-dfb4-50e2-a7bf-7ba54e5a2b0b', 3, 'When everyone is tired')
ON CONFLICT (id) DO UPDATE SET
  option_text = EXCLUDED.option_text;

-- 4. Insert Question Answer Keys (batched)
INSERT INTO question_answer_keys (question_id, correct_option_id, curated_explanation)
VALUES
('80dbfa6e-7c25-5e32-84b1-9f05c281f7ff', '61ec7862-d3d2-5544-8cc8-c386bff90ccc', 'Correct: AI builds systems that exhibit intelligent behavior.

Why other options are incorrect: Option A: A DBMS stores data. | Option C: A language is a tool. | Option D: Hardware is physical.'),
('9dee4578-4a43-5697-8aec-5b424df95ce0', '46e302ec-6c51-5768-ba64-e8aef7bae8c8', 'Correct: ML learns patterns from data.

Why other options are incorrect: Option A: Hand-coded rules are classical AI. | Option C: Storage is databases. | Option D: Visualization is analytics.'),
('1e09e948-fa92-5dd8-9145-e0431567a3dc', 'd2babae7-fcc5-5e32-b6e4-cf201b20f494', 'Correct: Analytics derives insights from data.

Why other options are incorrect: Option B: Compilers are tooling. | Option C: CPUs are hardware. | Option D: Networks are separate.'),
('620c0041-4948-5672-ab52-1ba8b454fe4a', '3417c51d-73fa-56b8-9819-14be6e59eedd', 'Correct: Supervised learning uses labeled examples.

Why other options are incorrect: Option B: Unlabeled data is unsupervised. | Option C: Data is required. | Option D: Rules are not the basis.'),
('014059bd-d26a-5ce6-b45c-432eec6760bd', '0237ba53-ca49-5e96-b3a2-cf3abdb4fbf8', 'Correct: Unsupervised learning finds structure in unlabeled data.

Why other options are incorrect: Option B: Labels are absent. | Option C: Images are one data type. | Option D: Text is one data type.'),
('6c49bb5b-341d-520d-ab50-5dca55c2e020', '8b89c1c4-0831-5a4d-a3ec-3feb69c30c6f', 'Correct: RL uses reward signals.

Why other options are incorrect: Option B: Labels are supervised. | Option C: Clustering is unsupervised. | Option D: Rules are not RL.'),
('c3494629-a1eb-5b9d-8707-611041a086de', '55b3f9c0-2e54-5865-8128-2154fac4da83', 'Correct: Datasets are collections of data.

Why other options are incorrect: Option B: Registers are hardware. | Option C: Cables are physical. | Option D: CSS rules style pages.'),
('70894b69-ffae-583c-808a-5c6e79b430c2', '1809ce3b-e750-5ede-a5ca-f786d1aea5a8', 'Correct: Models map inputs to outputs.

Why other options are incorrect: Option B: Tables store data. | Option C: Protocols govern communication. | Option D: Instructions are hardware.'),
('1bdcc78c-8012-5af9-abe7-f16342180441', 'a71da5b6-a00d-5508-8e75-83aa4aa0ef4a', 'Correct: Training optimizes parameters.

Why other options are incorrect: Option B: Encryption is security. | Option C: Parameters are retained. | Option D: Styling is presentation.'),
('475f461e-6200-56e8-bb0b-fa0dc9ba84d8', 'b20a21f7-f35d-5ef5-beeb-f277995f7934', 'Correct: Predictive analytics forecasts outcomes.

Why other options are incorrect: Option B: Encryption is security. | Option C: CPUs are hardware. | Option D: Routing is networking.'),
('12c34358-41c0-585d-9954-152e93b4493d', '97064af6-d1de-5c61-b8b6-4ff444aa878d', 'Correct: Descriptive analytics summarizes past data.

Why other options are incorrect: Option B: Prediction is predictive analytics. | Option C: Prescription is prescriptive analytics. | Option D: Encryption is security.'),
('21a93199-2dda-5bac-8d93-96c9c78e6b65', '4a03526a-1e53-5710-a329-a5c906c2a65a', 'Correct: Prescriptive analytics recommends actions.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('419fd0bb-ba2d-5a90-8428-88e300d337f1', 'adb76ed8-d109-57d0-81ce-bb6d76eff0c4', 'Correct: Semi-supervised blends labeled and unlabeled data.

Why other options are incorrect: Option B: Labeled-only is supervised. | Option C: Unlabeled-only is unsupervised. | Option D: Data is used.'),
('2d90c458-df46-58db-9e9d-435b7c0e15f9', 'a1d7ff80-9277-503c-b2cd-ba33489a082c', 'Correct: Clear goals guide data and evaluation.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data is still needed. | Option D: Evaluation remains.'),
('703b00ac-97e3-5840-be86-4e794c7f00ac', '7381957d-54c0-5b95-8415-722c68d9e87b', 'Correct: Generalization matters more than training fit.

Why other options are incorrect: Option B: CSS is styling. | Option C: Encryption is separate. | Option D: Networks remain.'),
('10cac5a2-886c-5bf6-9f59-b44964748fbb', 'e021684a-5f67-5bc9-91eb-a0af7d0c797b', 'Correct: Features are input variables.

Why other options are incorrect: Option B: Tables store data. | Option C: Registers are hardware. | Option D: Protocols govern communication.'),
('428b70e9-fb7f-5721-b36b-68aa932b4b65', 'c55eb121-1455-5bff-9281-a331e5cad7a7', 'Correct: Selection reduces irrelevant features.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Features are retained selectively. | Option D: Styling is irrelevant.'),
('d8702b48-65ff-5554-bb12-7052a0cb3a71', 'd56dc54d-c938-5e02-8c64-cda598c5a4cd', 'Correct: One-hot encodes categories numerically.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Categories are retained. | Option D: Compression is storage.'),
('824dc57d-8cce-5d5d-8624-51e567653dcf', 'dd56fd64-337a-551f-b4ba-ab225bfde327', 'Correct: The target is the prediction goal.

Why other options are incorrect: Option B: Rows are data. | Option C: CSS classes style. | Option D: Packets are networking.'),
('5e17d82a-7649-58d4-b975-dd76b40f55a6', '48f20ae5-c8c3-5b14-afc4-5079d833f9c5', 'Correct: Scaling normalizes feature ranges.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Outliers remain. | Option D: Labels remain.'),
('8d76fa8a-f294-5818-8499-e6028f5e4206', '9c84cb6e-02de-50a7-aa76-663581a6c5f0', 'Correct: Reduction simplifies models.

Why other options are incorrect: Option B: It reduces features. | Option C: Encryption is separate. | Option D: Data is retained selectively.'),
('ae4c2c7a-cba9-5cdc-aee7-7271c582cd79', '714ae9c2-2a31-56c0-8cb8-043752e9ae50', 'Correct: PCA reduces dimensions linearly.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routing is networking. | Option D: Styling is CSS.'),
('c5161ae4-ddac-5f2a-9f00-bccbea136f44', '020f9c02-9cfa-5075-8cdb-5f281dddc92a', 'Correct: Leakage gives unrealistic information.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Labels remain. | Option D: Evaluation remains.'),
('94a930d7-5dc3-5a2b-ad40-4183f64a3446', '1a369283-45d2-5b66-bce7-0ca818c43f35', 'Correct: Vectors are ordered numbers.

Why other options are incorrect: Option B: Tables store data. | Option C: Registers are hardware. | Option D: Packets are networking.'),
('eede9ba9-d4c9-5409-b1af-e453e99ba343', 'b4ba0191-6fca-57aa-9324-aa8a94baf885', 'Correct: Matrices are 2D arrays.

Why other options are incorrect: Option B: Lists are 1D. | Option C: Protocols govern communication. | Option D: Instructions are machine code.'),
('8817dae4-474b-58f8-99f8-ad8fa7dbbea0', 'eb0ecb3f-436e-5e1c-bece-e6d6859791b1', 'Correct: Derivatives measure change.

Why other options are incorrect: Option B: Color is visual. | Option C: Database size is storage. | Option D: Latency is networking.'),
('f886e876-632a-55c5-abb9-874547725bab', '6415e5de-9b9b-5643-ab11-94dfaef54991', 'Correct: The mean is the average.

Why other options are incorrect: Option B: The median is the middle value. | Option C: The mode is the most frequent. | Option D: The maximum is the largest.'),
('786a3c4e-078a-5aea-badf-c51443fe1709', '70b61233-2328-5abf-8131-de85b84d5bd5', 'Correct: Matrix ops compute weighted sums.

Why other options are incorrect: Option B: Encryption is security. | Option C: Databases are storage. | Option D: Routing is networking.'),
('4fcb11fa-87ce-5000-b2d5-cbd9043405bc', '2d8ccb51-b7f5-5ebd-aa00-71514a03f024', 'Correct: Probability models uncertainty.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('9680b733-7d54-5191-a333-cd2a41aeedd0', 'c0e0650d-f764-561f-896e-768b21c83b2c', 'Correct: Variance measures dispersion.

Why other options are incorrect: Option B: Database size is storage. | Option C: Latency is networking. | Option D: CPU speed is hardware.'),
('0ec49bdb-c00d-54e6-ae1f-a52ab8a7d9b7', 'beb0cd59-a63f-5830-80e7-e1b628bee99a', 'Correct: Convexity avoids local minima issues.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Learning continues.'),
('c6702cea-f965-59d3-99f9-b89114bc2002', '676bc8be-9ab3-5301-a559-fd67d56fe09f', 'Correct: Gradients guide optimization.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Parameters remain. | Option D: Routing is networking.'),
('028ae234-0269-57dc-8aa5-9b35209a23ea', '518bbd5e-3e64-5593-9421-94748d6a373b', 'Correct: Neural nets have neuron layers.

Why other options are incorrect: Option B: Tables store data. | Option C: CSS styles. | Option D: Cables are physical.'),
('34b78079-b081-54e2-84a7-19fe148a47bd', 'ed972f28-3fbc-5900-be4d-9e7cd40f364b', 'Correct: Activations add non-linearity.

Why other options are incorrect: Option B: Encryption is security. | Option C: Rows are data. | Option D: Packets are networking.'),
('835f68ab-724a-5b6c-b21d-ecc1ea6a81cc', '007f17e0-ad29-5b5e-b5ea-ae6fe2c9a244', 'Correct: Backprop computes gradients.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('9a8dfde1-b9c8-5b4d-b7e2-3c4f937d73ac', 'dfe2aea2-4f0e-55d5-97f0-326c82f7ec08', 'Correct: Loss quantifies prediction error.

Why other options are incorrect: Option B: Database size is storage. | Option C: Latency is networking. | Option D: CPU speed is hardware.'),
('13816624-3644-5eb5-bfa5-43965602ba1d', 'eb6f4b6a-61bf-53bd-8116-de43b4f94fbd', 'Correct: Overfitting harms generalization.

Why other options are incorrect: Option B: It fits training data. | Option C: Parameters exist. | Option D: Layers exist.'),
('4748002e-3a7b-522e-826e-cda8a77237c3', '542d3653-46e6-5df4-891f-b50b9cfc70d8', 'Correct: Dropout prevents overfitting.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Layers remain. | Option D: Labels remain.'),
('61375a2a-afc9-5c2e-a597-22352db6b8c2', '9942fb08-2154-5cff-bbfc-3497b32daece', 'Correct: SGD uses mini-batches.

Why other options are incorrect: Option B: Full-batch uses the entire dataset. | Option C: Data is used. | Option D: Labels alone are insufficient.'),
('00b0fca2-64cf-56c2-b65a-e506e8626c9c', '89fe74e4-a53b-56ed-a627-dcf509e9f803', 'Correct: Non-linearity enables complex functions.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Gradients remain. | Option D: Learning continues.'),
('6985ba61-1716-58b9-8742-0db4f7bbbed5', 'c96371e1-70d8-5c11-b457-0f4fc8ad9079', 'Correct: NumPy provides array math.

Why other options are incorrect: Option B: Web styling is CSS. | Option C: Indexing is database. | Option D: Routing is networking.'),
('0c33697b-5f10-5380-8390-43b0f8b7379e', '616736ce-3009-555c-bcba-0bbfa2c8c2b9', 'Correct: Pandas handles tabular data.

Why other options are incorrect: Option B: Encryption is TLS. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('aa603265-651a-5ea0-bea7-f94f2bfb5197', 'ed6be028-beff-5241-b8eb-c88840d74fca', 'Correct: Matplotlib creates plots.

Why other options are incorrect: Option B: Indexing is database. | Option C: Routing is networking. | Option D: Encryption is security.'),
('60478400-24d0-50a2-bdd6-aaeafbea6327', '3151fa46-8480-5cb9-88b0-3376ca4b969e', 'Correct: Lists are ordered and mutable.

Why other options are incorrect: Option B: Tables store data. | Option C: Protocols govern communication. | Option D: Registers are hardware.'),
('2122cfa3-88e2-5f8f-b7ce-ee111ec39d47', 'bc6e3aba-29d7-5c8c-97fc-83c42507d19d', 'Correct: Scikit-learn provides ML tools.

Why other options are incorrect: Option B: Web frameworks are separate. | Option C: Databases store data. | Option D: OSes manage hardware.'),
('b09c9161-4d4b-586f-aefb-bafa8dda2e14', '0d043407-61fc-56ba-b07a-6ff5b1c18660', 'Correct: Notebooks support interactive analysis.

Why other options are incorrect: Option B: Kernels are OS. | Option C: Routing is networking. | Option D: Encryption is security.'),
('6cc80882-4716-5f3f-a6f9-711597fc935d', '9a4da7f9-3ab5-5846-9711-e970fab7f27b', 'Correct: DataFrames are 2D labeled tables.

Why other options are incorrect: Option B: Packets are networking. | Option C: Registers are hardware. | Option D: CSS rules style pages.'),
('3dfe48e9-fbde-58f9-a13b-07dee7c6ba2b', 'e046f4e2-6a02-5360-99ba-4023e3af548d', 'Correct: Vectorization uses optimized backends.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Memory remains. | Option D: Python remains.'),
('97147f1c-83c5-5e6e-b1da-b0cb8a1dc516', '65b2a559-8430-5874-817a-bcbd6f9dce9c', 'Correct: CNNs excel at images.

Why other options are incorrect: Option B: Tables are tabular data. | Option C: Routing is networking. | Option D: Encryption is security.'),
('a96725d1-89c3-5ba0-adbe-461e77516fd2', '2724a703-3340-5eee-9ce5-536bd1149112', 'Correct: RNNs handle sequences.

Why other options are incorrect: Option B: Images use CNNs. | Option C: Databases are storage. | Option D: Networks are separate.'),
('f3ce259e-45d8-57d8-bb1d-5664059275d5', '2b00e06f-41f8-5191-a5b0-2f01ff57f031', 'Correct: Transformers use self-attention.

Why other options are incorrect: Option B: Convolutions are not the core. | Option C: Recurrence is not required. | Option D: Parameters exist.'),
('3d3831c4-7aff-572a-880c-ec4c8051f903', '43f33156-3a62-5760-83ed-3c4a9e70ccf7', 'Correct: Attention weights relevant input.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Layers remain. | Option D: Labels remain.'),
('2f14bfbb-54b3-5910-ac11-65da582a3dec', '7b8a1ed7-953d-5506-aeb4-6a3abe218751', 'Correct: Transfer learning reuses learned features.

Why other options are incorrect: Option B: Weights are pretrained. | Option C: Data is used. | Option D: Rules are not the basis.'),
('75ad2b37-b16a-5852-8486-3ba63075fdd9', 'a87582f6-2c46-5ff2-bc3d-17ddce9e5460', 'Correct: Batch norm stabilizes training.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Layers remain.'),
('480bc884-0989-5a4e-9b49-723c171079f3', 'b8e99ee4-f1b0-5a0b-9c98-578ab3f950de', 'Correct: Self-attention captures long-range links.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Attention is central. | Option D: Learning continues.'),
('14fd642e-b0d5-5198-93cc-70374ee3ec42', '6cc848c1-f7bd-5376-85fb-dfcf735db1c6', 'Correct: Cleaning fixes data quality issues.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is presentation. | Option D: Routing is networking.'),
('60a6c8be-1c8b-599d-bcd5-28e6b1e66e05', 'b8cc674a-ccab-58a1-b269-1ccf175319e5', 'Correct: Missing values need treatment.

Why other options are incorrect: Option B: Ignoring can bias models. | Option C: Encryption is separate. | Option D: Conversion is unrelated.'),
('d2444beb-92d5-5535-a624-77bb6462f698', '06bf22b8-fc19-5c51-84ea-1cbb024b2440', 'Correct: Duplicates can skew learning.

Why other options are incorrect: Option B: It can harm models. | Option C: Encryption is separate. | Option D: Labels remain.'),
('047eb903-dd97-5ddd-b914-21200c55cfbb', 'c1fc74e2-35cb-5792-b327-709760a36d38', 'Correct: Normalization scales values.

Why other options are incorrect: Option B: Values remain. | Option C: Encryption is separate. | Option D: Noise is separate.'),
('6890a0ef-8681-5f8e-8e2d-a0b0208b6a73', '873d27a3-5c6f-571c-aad3-d8aa7eac62f0', 'Correct: Outliers can bias models.

Why other options are incorrect: Option B: They can harm models. | Option C: Encryption is separate. | Option D: Labels remain.'),
('e8c277b0-dd3f-5f83-939f-e7544b2b8ef2', '748fcd30-193b-535e-b5aa-ef9b0685b49a', 'Correct: Stratification maintains class ratios.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Labels remain. | Option D: Evaluation remains.'),
('9e319d5b-5ccf-5e39-bec6-7c0062bf0bfe', '43e984e2-aae7-5d4d-a3a9-c5947268633b', 'Correct: Tokenization splits text.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('80d9a335-b4a4-50db-8d3e-7ebcc9999466', '37481251-2a41-5bfd-9beb-cf8126439118', 'Correct: Stop words are common and low-information.

Why other options are incorrect: Option B: Rare words are not stop words. | Option C: Encryption is separate. | Option D: Rows are data.'),
('215289b6-5d74-5bfa-94aa-e0254aca864e', 'ef034566-3943-5ef2-97df-b91a611c244b', 'Correct: Sentiment analysis detects tone.

Why other options are incorrect: Option B: Schema is data. | Option C: Routes are networking. | Option D: CPU speed is hardware.'),
('7d1c99ac-a4af-585f-a6cc-11d199cffe53', 'bf95c422-78ed-5caa-8a01-0ba0de394b81', 'Correct: Embeddings are dense semantic vectors.

Why other options are incorrect: Option B: Strings are raw text. | Option C: Rows are data. | Option D: Packets are networking.'),
('c6eae334-a0fc-5c5f-8fd1-ccb6cf3c7678', '6e0ea61a-6b95-5dd9-b652-fce19a07c8db', 'Correct: Lemmatization yields valid lemmas.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Words remain. | Option D: Routing is networking.'),
('4734df22-91a0-503d-a7e0-9330e4fe4696', '394dd1a4-3b6d-5800-a8ac-7b60d43f1d89', 'Correct: Embeddings reflect training data biases.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Context is modeled. | Option D: Training continues.'),
('33724ecb-c470-51c2-8960-f7a9085c0426', '2f8b48bc-2f21-5037-bc04-9774174c7b82', 'Correct: EDA explores data structure.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('8e0bc9c0-01f0-5421-b13b-26e1f4bed05d', 'e993a3f9-7750-575d-ba64-e0d935102062', 'Correct: Histograms show distributions.

Why other options are incorrect: Option B: Schema is data. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('7cdea15f-a4d9-5b22-af69-2d32df14aa4e', '2a5835ce-873a-5d1e-b252-2ef5dae2911d', 'Correct: Scatter plots show relationships.

Why other options are incorrect: Option B: Mean is a statistic. | Option C: Schema is data. | Option D: Topology is networking.'),
('8f8cbef2-c2fc-5848-8fd5-34c5b2f771f9', '62cb2a7b-00a5-5000-b393-9c46b909a548', 'Correct: Correlation shows relationships.

Why other options are incorrect: Option B: Encryption is security. | Option C: Packets are networking. | Option D: Instructions are hardware.'),
('e3b793d3-18e7-52b4-8e53-0fe4305c7d94', '48c55b80-d74c-5562-b680-aadbb1f501fd', 'Correct: Box plots show distribution summaries.

Why other options are incorrect: Option B: Median and quartiles are shown. | Option C: Schema is data. | Option D: Topology is networking.'),
('e2e2a39c-d227-5345-b44c-bfda21ee590d', '2dde2a55-3a30-50a0-b4f2-3507917d5e10', 'Correct: Confounders can explain correlations.

Why other options are incorrect: Option B: Correlation does not prove causation. | Option C: Causation can be studied. | Option D: Data can be correlated.'),
('b333c1cd-e286-59a6-8b2c-3cff7f547f44', '62920602-3bf8-5163-b0ba-8a09cb6774db', 'Correct: CV interprets images.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('a2834618-c335-58ff-80d8-a9b5ecb5ea03', '239495c6-4dbb-5281-8977-d3e2e4e148b5', 'Correct: Classification labels images.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Rows are data.'),
('0fb85c80-7454-5c34-8149-fe6198472e25', '9edfc37b-ac7b-5360-821d-27cab661af50', 'Correct: Detection localizes and labels.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('1de3de71-d0ee-5212-b921-f64c333bae21', 'eda6e11f-e97e-574d-8b79-694fefaf9cc5', 'Correct: Convolutions extract spatial features.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is presentation. | Option D: Routing is networking.'),
('031629fa-a08b-5516-b630-d190e5793f54', '26c015ef-cc5e-511f-9ca1-08332c4b1924', 'Correct: Augmentation improves generalization.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Images are retained. | Option D: Routing is networking.'),
('c3c00218-6f10-553d-9f2f-6d85442165e9', 'b3c5c96d-2483-5aa6-9da1-41ff89a43548', 'Correct: Adversarial perturbations exploit model sensitivity.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Layers remain. | Option D: Training continues.'),
('98e2fdc9-23c0-5b95-9cbf-e73027082add', 'f14ebb9f-3f3d-5552-9fb3-cedc03c05b7a', 'Correct: Classification predicts classes.

Why other options are incorrect: Option B: Regression predicts continuous values. | Option C: Encryption is security. | Option D: Routing is networking.'),
('1b2da606-8c19-5391-bd8f-77c566b89e8a', 'ef8b7757-90d6-5db0-ab57-8b1e5ff8b67c', 'Correct: Regression predicts continuous values.

Why other options are incorrect: Option B: Classification predicts labels. | Option C: Text is a data type. | Option D: Images are a data type.'),
('801cfced-b5e9-57a3-88d6-1fecaa6beef2', '4dd810b6-edcc-536e-9fc6-d3e9bea9e6a9', 'Correct: Linear regression minimizes error.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Clustering is unsupervised. | Option D: Labels remain.'),
('65579e17-4c1a-5728-b44a-505393ece1a5', '44e85d6d-0cc9-50ab-b9c9-d2c2e6fff3ef', 'Correct: Logistic regression models class probabilities.

Why other options are incorrect: Option B: It is used for classification. | Option C: Clustering is unsupervised. | Option D: Encryption is security.'),
('3e7be956-11f5-58a6-850a-2db8df71320e', '7d08172f-c45f-5660-9caa-172b477e79cf', 'Correct: Precision = TP / (TP + FP).

Why other options are incorrect: Option B: That is recall. | Option C: Encryption is security. | Option D: Network speed is separate.'),
('c912c97f-e6d6-5c8e-8dfd-5d52c62f12e9', 'e1e4c286-2e06-5142-ac33-68581afd4f80', 'Correct: Recall = TP / (TP + FN).

Why other options are incorrect: Option B: That is precision. | Option C: Model size is separate. | Option D: CPU speed is hardware.'),
('1081ed37-c803-5999-b8f6-da0fc1fa63e7', '720a6292-990c-5ec3-a3e1-676d12680d88', 'Correct: F1 combines precision and recall.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Labels remain. | Option D: Evaluation remains.'),
('5f06948d-da38-53e0-a4f2-c43a0efd849b', '9d636e20-8c9d-5761-a0a7-3a30f7bc0705', 'Correct: The 3 Vs describe big data.

Why other options are incorrect: Option B: Big data is large-scale. | Option C: Images are one type. | Option D: Text is one type.'),
('b2a662ae-649e-5e3b-8242-6313fd8e3c38', '86606570-5256-56a0-95a8-d5b199773fb7', 'Correct: Hadoop handles distributed big data.

Why other options are incorrect: Option B: Web styling is CSS. | Option C: CPU design is hardware. | Option D: Routing is networking.'),
('63da1bc8-70a5-52ae-bde0-ee2f72531f37', '5f0d8081-5a71-58ae-a7c5-ba4c39999eb8', 'Correct: MapReduce supports parallel processing.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('59116bd5-013e-54c0-a67a-549ada6d8241', '0453bb1d-10e6-572b-a37c-95780a2abbe8', 'Correct: Spark uses in-memory computation.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Styling is presentation.'),
('7179d461-28dd-5bbb-90c9-046c2e8f56ae', 'f13ce86e-2fe6-5d41-b42d-3c22c9c9df66', 'Correct: Partitioning supports parallelism.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Processing continues.'),
('e5e4a18d-587d-5dda-aecb-9d1eddec6620', 'bfee43b2-c0c7-56d7-b371-354f94e3ca71', 'Correct: Ensembles combine models.

Why other options are incorrect: Option B: Multiple models are used. | Option C: Databases are storage. | Option D: Networks are separate.'),
('509afc8d-f6ec-52c6-9a60-eb1dfdd4e106', 'd3a566b5-450d-5e57-b13e-aece4792c255', 'Correct: Bagging uses bootstrap samples.

Why other options are incorrect: Option B: Samples vary. | Option C: Data is used. | Option D: Labels alone are insufficient.'),
('8daab7db-1093-581e-8a24-cb9e9cd6edb1', '9dad574b-81d0-50d1-addd-6765a0a8efcb', 'Correct: Boosting corrects prior errors.

Why other options are incorrect: Option B: Bagging trains independently. | Option C: Data is used. | Option D: Labels alone are insufficient.'),
('98552c70-d3a4-57f8-977b-c16ee346fbbc', '1f9371a5-7cb1-5624-b523-d10d9b1835db', 'Correct: Random forests combine trees.

Why other options are incorrect: Option B: Neural nets are separate. | Option C: Databases are storage. | Option D: Routers are networking.'),
('f0286d69-8120-5a4f-a808-06ff5c4147b6', '7c2f6e8b-3822-5d5e-8433-67ef883e6be2', 'Correct: Averaging reduces variance.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('952871b0-2deb-5671-a870-122adb427026', '18a93136-3bfc-5b99-892f-d28fd95d71b8', 'Correct: Deployment serves models in production.

Why other options are incorrect: Option B: Training precedes deployment. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('09ce8de3-cb86-58df-976a-66c8c03bd707', 'fcd52257-bd8f-5c08-957f-c4dcbec9c6d4', 'Correct: MLOps manages ML lifecycles.

Why other options are incorrect: Option B: Web styling is CSS. | Option C: CPU design is hardware. | Option D: Routing is networking.'),
('840d533e-020b-5c17-a382-b727c25b2172', '480261f2-63af-588d-8c80-d1833383559b', 'Correct: Monitoring detects drift and degradation.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('d92d4603-c809-58fc-bbc2-eed825767132', 'fd8ba00c-78f4-54d8-9a90-828b51db6425', 'Correct: Registries track model versions.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Models are retained. | Option D: Styling is presentation.'),
('0f969f83-bfbe-5ada-90cf-bdf216690cee', '215c40e2-7101-5c6c-a802-3893366aee94', 'Correct: Drift harms real-world accuracy.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Models remain. | Option D: Serving continues.'),
('5c577325-1412-590a-92c7-5b50367f652a', 'ea9216fc-a06d-50b7-b60b-3f69a59f9510', 'Correct: Clustering groups similar points.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: CPU speed is hardware.'),
('1f615b02-3055-549c-96d5-3f0da88f679e', '717081c8-4f40-5038-824d-9ec089b35312', 'Correct: K-means clusters data.

Why other options are incorrect: Option B: Encryption is security. | Option C: Protocols govern communication. | Option D: Instructions are hardware.'),
('e6a0c561-b7bf-51f4-8d3a-9ec5e61a281c', '25808c9f-883d-59bd-b289-2dcb4dc1ae97', 'Correct: Hierarchical clustering builds a dendrogram.

Why other options are incorrect: Option B: Multiple clusters result. | Option C: Encryption is separate. | Option D: Routing is networking.'),
('0affef4a-75dd-5c7c-bb25-873ce380b7e5', '1cb82d3f-1fb6-563c-b8f0-a2bf987a9eba', 'Correct: DBSCAN uses density.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: CPU cycles are hardware.'),
('7d708a97-f57f-58d2-b0a4-f58fbb2f7610', 'f6c26a09-324e-5727-a0dc-3412818b06d6', 'Correct: Cluster count selection is nontrivial.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('fbd8db73-408f-5294-8084-7a4580dd3cf3', '34300eed-ac65-57a8-b9c1-c76fbdbcef5e', 'Correct: Ethics covers responsible AI use.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('71cc8167-094b-5fa3-92bf-6f982dfef241', '711bdcc5-b92a-59d2-a4fd-e48bc7990431', 'Correct: Bias can cause unfair outcomes.

Why other options are incorrect: Option B: CPU speed is hardware. | Option C: Database size is storage. | Option D: Cables are physical.'),
('3442f4e7-2c7a-5460-a04f-2a91504c636f', '51de1d41-c014-5ba5-997f-27c01e42b581', 'Correct: Differential privacy limits individual exposure.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Styling is presentation.'),
('1803b9b9-81e1-5d65-b04b-b3ec006d4a14', '235f834b-9703-5274-a44d-a73090d30ae5', 'Correct: Explanations support trust and accountability.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('4d0713ce-126f-5805-815d-aebff045eb10', 'cd818627-7f0a-558b-b0a9-41a7ce4b9b08', 'Correct: Accuracy is correct/total.

Why other options are incorrect: Option B: Encryption is security. | Option C: Latency is networking. | Option D: CPU speed is hardware.'),
('dd7f9678-b6f4-55dc-a6d6-ee4f04fda617', 'c0403f61-914d-5f37-b87d-e9aa578386ee', 'Correct: Cross-validation estimates generalization.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('1cf3c0b5-af96-5aeb-a48c-3f6c3d5d4a33', '164a907f-c542-5f0e-b82e-6392b04bf8ad', 'Correct: Confusion matrices summarize predictions.

Why other options are incorrect: Option B: Encryption is security. | Option C: Packets are networking. | Option D: Registers are hardware.'),
('f3a2e965-0985-53e0-acfc-70e7c996750a', '6ad5079a-8b80-5f9d-9faf-98bdfb6f4bbb', 'Correct: AUC summarizes class separation.

Why other options are incorrect: Option B: Encryption is security. | Option C: Latency is networking. | Option D: CPU speed is hardware.'),
('08a43004-a272-512b-bcce-c7fd5a3708cd', '6cdd2015-0e0b-5479-abdd-3ccc520cea19', 'Correct: Validation supports tuning.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Styling is presentation.'),
('a13c9885-62ca-5c6b-a94f-761d9abae31e', 'bbbdcd29-98a8-56ca-9fe1-79d3583914e1', 'Correct: Majority-class bias inflates accuracy.

Why other options are incorrect: Option B: Minority performance is often poor. | Option C: Labels remain. | Option D: Accuracy is computable.'),
('4c2d07a8-a069-58ec-9686-9d64d86d2946', 'c3919a70-9f3c-57c1-a401-a53c80094289', 'Correct: Labels are target outputs.

Why other options are incorrect: Option B: Tables store data. | Option C: CSS classes style. | Option D: Packets are networking.'),
('7840df50-b500-5bb7-859f-6f0ed3682f6b', '4fc16524-3130-5013-a007-cff236ce4c52', 'Correct: Algorithms define learning procedures.

Why other options are incorrect: Option B: Databases store data. | Option C: Cables are physical. | Option D: Registers are hardware.'),
('ffe59784-d6e5-5af3-8e56-a64557448cda', '72e48fdc-3480-5988-b3d5-447edf3c4a3a', 'Correct: Hyperparameters are set before training.

Why other options are incorrect: Option B: Weights are learned. | Option C: Rows are data. | Option D: Routes are networking.'),
('7cccfcba-e970-5845-ae3d-ba4260034f6c', '1b173be6-50d1-5f59-a165-544258ada0dd', 'Correct: ML learns from data.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('afe1bfd0-ffdb-5b42-b8e2-f523b5a8f4cc', '80348a12-2a8c-5bf0-a090-370a0a6a0dbf', 'Correct: Garbage in, garbage out.

Why other options are incorrect: Option B: Complexity cannot fix bad data. | Option C: Data quality matters. | Option D: Models need data.'),
('26fd921c-0760-50a8-8bf6-92785b90fca6', '3567448d-062e-5079-8cb2-503e1c53a58b', 'Correct: Extraction derives new features.

Why other options are incorrect: Option B: Encryption is security. | Option C: Rows are data. | Option D: Routes are networking.'),
('06f5cd6e-0ada-533f-b014-6ee71fea38e1', 'a5b98b48-0626-52c8-9568-0d47977c5f73', 'Correct: Standardization centers and scales.

Why other options are incorrect: Option B: Values can be negative. | Option C: Values can be positive. | Option D: Scaling is deterministic.'),
('6e333dbe-117a-5bc7-8148-8b1911533a1c', '50c7e8c4-7f70-5e16-a128-1929f67535f7', 'Correct: Noisy features hurt generalization.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Labels remain. | Option D: Evaluation remains.'),
('ba5b9be4-5eb1-5492-985e-fb95dc8c67a9', '878e0b57-7053-5fbc-8e2d-a6735f4f949b', 'Correct: Median is the middle value.

Why other options are incorrect: Option B: Mean is the average. | Option C: Mode is most frequent. | Option D: Maximum is largest.'),
('585369d9-f85e-5329-96a4-fa4797d733c6', '4cd92951-414e-5348-8e6e-613323fb7569', 'Correct: Dot product relates vector alignment.

Why other options are incorrect: Option B: Encryption is security. | Option C: Database size is storage. | Option D: Latency is networking.'),
('83bf52d7-db80-5eeb-87ab-ccb76b3ad40d', '86f401cc-e24e-5786-b2b6-fdc24e882a3c', 'Correct: Stability prevents error accumulation.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Computation continues.'),
('2f0b1c5b-a5b2-5843-bcc6-fa5ac68af958', 'a5e64b53-f71e-5804-b16d-89a0e8cb9859', 'Correct: An epoch is a full pass.

Why other options are incorrect: Option B: A step is one update. | Option C: Layers are architecture. | Option D: Rows are data.'),
('69c07dc7-d18e-5bbd-89a8-acacda206356', 'c9ebc447-f729-56eb-a261-183392e3ebaf', 'Correct: Learning rate scales updates.

Why other options are incorrect: Option B: Encryption is security. | Option C: Database size is storage. | Option D: Latency is networking.'),
('cfc3fd67-f012-5354-a427-bc44ad7000f6', 'af14e3e9-fe90-5ac8-9f13-50577f4424e0', 'Correct: Overshooting destabilizes training.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('1b780a94-f389-5e7b-b2c6-d3d3e6132438', '65097ebc-73a3-57ba-af09-65f6b089aec6', 'Correct: Dictionaries map keys to values.

Why other options are incorrect: Option B: Lists are sequences. | Option C: Numbers are one type. | Option D: Images are media.'),
('feca660e-5a51-51df-8324-9269df3cd834', '006def56-7860-5c6e-8020-a9114033197a', 'Correct: Seaborn extends Matplotlib.

Why other options are incorrect: Option B: It uses Matplotlib. | Option C: It uses Matplotlib. | Option D: It is a plotting library.'),
('5dd5757a-3231-5592-aedc-3d535918375d', '33eb1353-0394-5a3c-b43d-a44d9d9b0ccc', 'Correct: Seeds ensure reproducibility.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('4b34bcbd-e68b-5a77-a469-8a0921ad1b8d', '72713a63-55b1-5ba1-bc35-232982445c40', 'Correct: GANs have generator and discriminator.

Why other options are incorrect: Option B: A discriminator is also present. | Option C: A generator is also present. | Option D: Databases are storage.'),
('56d62b50-094f-531f-b88e-9c74aee77f09', 'b09fa425-9dd3-5cb6-997c-fc2f08a1f82b', 'Correct: Autoencoders reconstruct inputs.

Why other options are incorrect: Option B: Encryption is security. | Option C: Input remains. | Option D: Routing is networking.'),
('ae5daeee-ec41-5ed8-9870-5e6be8df01f5', 'd4a11ba6-71ac-58fe-8cc3-47921b307e33', 'Correct: Adversarial objectives can oscillate.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Layers remain. | Option D: Training continues.'),
('22fc3d97-9ebb-515f-84cc-1033f68a78c5', '7d538b3b-01ae-5918-aaff-1a57bffdc970', 'Correct: Imputation replaces missing values.

Why other options are incorrect: Option B: Encryption is security. | Option C: Rows are data. | Option D: Routes are networking.'),
('e06e9f6f-9ab3-59ab-920b-b912b4f9491a', '20f02610-d049-58cf-9441-ab597ec8b0ca', 'Correct: Label encoding uses integer codes.

Why other options are incorrect: Option B: Floats are not the default. | Option C: Images are media. | Option D: Encryption is security.'),
('edb2f664-e23d-5ed1-b946-043b4efcecb2', '32662c46-4f31-5b86-a883-102f47c98747', 'Correct: Test leakage biases evaluation.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('bc110b12-2fc9-5659-b5a4-dbae01122f90', '2a76a5c5-4992-5ddf-934b-ec11ed94ceb8', 'Correct: Bag-of-words uses frequencies.

Why other options are incorrect: Option B: Encryption is security. | Option C: Rows are data. | Option D: Routes are networking.'),
('e7ed95b1-2933-505e-b0d1-ae5a096ede7d', 'a2e38726-fe4b-5251-80b0-f2515c158537', 'Correct: NER finds named entities.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('6c7d5c59-0f01-5098-9dd4-dd619ad92e0e', '798c9575-088b-58de-aedb-7662a19252f8', 'Correct: Context disambiguates meaning.

Why other options are incorrect: Option B: Meaning can vary. | Option C: Encryption is separate. | Option D: Labels remain.'),
('a20397a1-61f4-52bb-9e47-ff64c76f11ec', 'd44bedd3-b508-50d3-a8f2-7002c31ec89f', 'Correct: Count plots show category frequencies.

Why other options are incorrect: Option B: Encryption is security. | Option C: Latency is networking. | Option D: CPU speed is hardware.'),
('7ef1ca4f-9e71-5dbe-9f1c-b8aeabaabe33', 'dcc06cba-d9f6-5323-8c44-e491593cb5f8', 'Correct: Pair plots show pairwise relationships.

Why other options are incorrect: Option B: Multiple pairs are shown. | Option C: Encryption is security. | Option D: Routes are networking.'),
('8238bfa0-fdc6-574c-b9fb-0f2de1c785ff', '48f5031f-488e-5b74-96ab-dea292311d07', 'Correct: EDA informs modeling decisions.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Models remain. | Option D: Evaluation remains.'),
('ef67dfd7-6623-5920-bcce-893f868cf5a8', 'c186f29b-fc99-5aee-ac34-8b1a465c5421', 'Correct: Segmentation labels regions.

Why other options are incorrect: Option B: Encryption is security. | Option C: Rows are data. | Option D: Routes are networking.'),
('c8f311cf-793f-5fa0-96fd-8001ddb22b16', '1e69afef-2614-579b-b766-cc3671cea9fd', 'Correct: Pooling downsamples feature maps.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is presentation. | Option D: Routing is networking.'),
('f795e90a-8562-57eb-8613-cec11ae008ae', 'ab710988-2ed4-5064-94f9-9650aecfde43', 'Correct: Pretrained features reduce data needs.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Layers remain. | Option D: Training continues.'),
('7e8ca8e4-a5dd-58f7-a8e9-96174222b7f0', '2c547f5d-c490-56b8-b3d3-1c4626103cf2', 'Correct: Trees split on feature thresholds.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('ec4d6c45-e69c-5db6-b7a4-93f6d2254151', 'c6cc50f9-f0de-533f-bd5e-cc6fabe52738', 'Correct: Confusion matrices count outcomes.

Why other options are incorrect: Option B: Encryption is security. | Option C: Latency is networking. | Option D: CPU speed is hardware.'),
('9cdec8ae-e870-5740-b7e2-6abba56101af', '143c5dd8-b00d-5fea-b12a-1708e4bb2ea9', 'Correct: Deep trees memorize noise.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Labels remain. | Option D: Training continues.'),
('d0622d8f-4ae3-527e-bc60-ddce959ca385', '00769086-aa3b-594e-b5d6-5fcf3200961d', 'Correct: Data lakes hold raw data.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS is styling. | Option D: Instructions are hardware.'),
('46f54b5f-915e-57a9-b1a6-ecdf98448023', '0221750e-410f-5e90-9d00-a6b5761a6abc', 'Correct: Stream processing is continuous.

Why other options are incorrect: Option B: Batch processing is nightly. | Option C: Databases are storage. | Option D: Images are media.'),
('0a547cdf-ca7a-53a5-a07f-b1f920eb2ff2', '7ad81498-0d94-5990-b869-1af7ee522fee', 'Correct: Fault tolerance maintains processing.

Why other options are incorrect: Option B: Failures occur. | Option C: Encryption is separate. | Option D: Processing continues.'),
('c5bf2f27-9b02-5706-b4f0-86e56acaf9d1', '3b1d40f8-46fa-5421-a162-2ac6d39c77d1', 'Correct: Stacking uses a meta-model.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Models remain. | Option D: Styling is presentation.'),
('b0431e35-7a32-553f-a179-3fdda77d7a26', 'abf6b167-e713-5b93-b576-8a338130e5de', 'Correct: Boosting corrects residuals.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Labels remain. | Option D: Training continues.'),
('39067b0d-39bf-504b-8e98-18e4d754f550', '1fbd7b57-9087-55ab-94c0-2a166dd2ab6b', 'Correct: Excess learners can memorize noise.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('7ae0cf15-a87d-54b6-afe6-5149bb102bca', 'a3a4e877-7edf-533d-b1ca-8a70a4befcbb', 'Correct: Endpoints serve predictions.

Why other options are incorrect: Option B: Tables store data. | Option C: Cables are physical. | Option D: CSS rules style.'),
('25eec053-9dc6-5947-8779-a1a880d0334d', '9fefd439-ae32-526b-9871-e0c5ffe86b00', 'Correct: A/B tests compare variants.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('77d9a782-fe4d-5c3e-9c13-59bb1f1e2dd1', '8627392f-3395-5efc-8f17-775069d8d85c', 'Correct: Monitoring detects degradation.

Why other options are incorrect: Option B: Models can degrade. | Option C: Encryption is separate. | Option D: Serving continues.'),
('38ed673d-0944-5cca-a03c-bc8980348eab', '4edd132f-b1af-5368-b834-060c0b6a945e', 'Correct: Anomaly detection finds outliers.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('4dcf13a9-ea0d-52bb-87c6-f0c1f6b7693c', '902c1ded-f6ce-5d0f-90e6-b0a92f08e20d', 'Correct: Elbow method suggests cluster count.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('6c73568d-0101-594d-bd40-df51d908f722', '60d1c554-e02a-5c89-842b-bc71582ca578', 'Correct: K-means assumes spherical clusters.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('11f7ac8a-4ad7-5460-937a-9b8ccdc23ec4', 'c40e185d-8ad7-5afc-bde9-bd56eda062df', 'Correct: Privacy protects personal data.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('eba27a04-7bfb-57e3-8558-21a1e94fb9db', '8fb9f11c-d864-5caf-8827-5fe4aaf1dcb6', 'Correct: Adversarial attacks mislead models.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('be3e6257-7b0d-5036-96e8-0bfd148ba925', '36ff4c29-b27c-52ab-ba01-b23709eb9fcb', 'Correct: Transparency enables accountability.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('fd06c079-5b01-5f55-a0d8-a790a0bcb14a', '8a4cb571-8e59-5117-9087-3d11d3ab0c72', 'Correct: Test sets provide final evaluation.

Why other options are incorrect: Option B: Validation tunes hyperparameters. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('318f34af-e626-5780-b697-1b143e448962', '186e14c2-fb4c-56d6-b328-3a3dd3d39e62', 'Correct: MSE evaluates regression.

Why other options are incorrect: Option B: Classification uses other metrics. | Option C: Clustering uses different metrics. | Option D: Encryption is security.'),
('e212c7ae-6778-516f-805e-f0fe09b3363f', 'f5b529e9-ec9a-528d-a8e4-f12ef4b11670', 'Correct: Split variance affects reliability.

Why other options are incorrect: Option B: Holdout has variance. | Option C: Encryption is separate. | Option D: Labels remain.'),
('cd32d979-33b3-5577-b621-f643f6645c5c', 'ae113bc2-d9aa-574f-9467-74efec9310d1', 'Correct: Feature vectors encode examples numerically.

Why other options are incorrect: Option B: Tables store data. | Option C: Cables are physical. | Option D: CSS rules style.'),
('f86f44ce-d96d-5c96-8408-91d1eb6a9aa7', 'f971eabe-91c3-560c-a5a6-3264cc232770', 'Correct: Classes are prediction categories.

Why other options are incorrect: Option B: Rows are data. | Option C: Registers are hardware. | Option D: Routes are networking.'),
('1a690f7a-9c08-5739-9c25-8969387759cd', '91aeba1f-5124-555f-a27e-94c9db6d4ed3', 'Correct: Batch learning uses the full dataset.

Why other options are incorrect: Option B: Online learning updates per example. | Option C: Encryption is separate. | Option D: Labels remain.'),
('548e38fb-361a-54ef-aca7-92b104260789', 'c9152916-18e9-5621-90d7-e542d70b6374', 'Correct: The trade-off governs generalization.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('2027e59c-e778-5cb5-83a0-2d36f485052f', 'cde9db52-781a-5a39-b3a9-3ea63eade7f4', 'Correct: Importance measures contribution.

Why other options are incorrect: Option B: Encryption is security. | Option C: Database size is storage. | Option D: Latency is networking.'),
('dc1a7e54-7ea3-5d5a-a0ca-b6213a72d75b', 'f1ca69ba-6368-5fc4-9858-8efb1d0bc9aa', 'Correct: Min-max scales to a range.

Why other options are incorrect: Option B: Values can be positive. | Option C: Scaling is deterministic. | Option D: Encryption is security.'),
('cd825abe-9e18-5b51-8396-f72ec99d3d0c', '7a0516ff-2220-552d-a303-a40f0b81e622', 'Correct: Improper target encoding leaks labels.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('72445f27-1ec9-5404-95ae-363eceea8b36', '00a520b5-11f0-516c-9ddc-79c28876e9fc', 'Correct: Mode is most frequent.

Why other options are incorrect: Option B: Mean is average. | Option C: Median is middle. | Option D: Maximum is largest.'),
('67b8d673-8348-5545-98f2-b74becea3534', '98dd884a-3cf9-541c-a970-1f0d7ea4ad54', 'Correct: The chain rule enables backprop.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Styling is CSS.'),
('d32b1205-e7d2-58fd-9988-1eff3d02fab2', '2e8355ff-7a37-5ed7-baee-81e36cf8440b', 'Correct: Regularization controls complexity.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('30ffa045-e7a8-557c-8911-1aff73388db8', '86e6e602-be9d-58c0-8c39-b5dbb4e60c22', 'Correct: Dense layers fully connect neurons.

Why other options are incorrect: Option B: Convolutions connect locally. | Option C: Neurons are connected. | Option D: Hidden layers are included.'),
('6d7222b4-1dff-54ee-af46-70d4691e2314', '3bc78263-9e22-5bc5-bc84-ae97e017ba61', 'Correct: Early stopping avoids overtraining.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Layers remain. | Option D: Validation continues.'),
('08b8b246-1968-552a-a320-cb72fed84eb4', 'e712cef9-2f07-5c8f-9ddf-320a81f5abf3', 'Correct: Small gradients hinder learning.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Gradients exist. | Option D: Training continues.'),
('34f33a03-c6b0-5181-aa46-31eee6d73eff', '6a46de97-b40b-5c21-b42e-47a47e31580e', 'Correct: Tuples are immutable.

Why other options are incorrect: Option B: Lists are mutable. | Option C: Dictionaries map keys. | Option D: Tables store data.'),
('1dceba6f-c6b8-5dda-9ac1-d7f2c4f9978b', 'efe0d92b-24ff-5621-8693-c0a1d6cbeb01', 'Correct: Series are 1D labeled arrays.

Why other options are incorrect: Option B: DataFrames are 2D. | Option C: Packets are networking. | Option D: Registers are hardware.'),
('4b5b666d-8a89-566d-adb9-236458348f50', '8c55dd77-59fe-59d0-9ce7-2c178583603a', 'Correct: Memory limits affect feasibility.

Why other options are incorrect: Option B: Memory is finite. | Option C: Datasets can be large. | Option D: Python uses memory.'),
('6821df60-8662-59c6-8fe5-f8c094791d9e', 'be8c51ea-6272-5e31-95e4-26795b47a0ee', 'Correct: Residuals ease gradient flow.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Layers remain. | Option D: Training continues.'),
('c7a1797d-bde7-511d-8749-11adfca61df4', '61c8a787-b3e4-5d19-b8e9-36cfc9005cd7', 'Correct: Seq2seq maps sequences.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('e3cb19d6-211c-5a8c-8844-f9673e043b02', '2376601f-1184-5ca9-bd94-8b3328a01c6c', 'Correct: Positional encoding adds order.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Positions remain. | Option D: Attention continues.'),
('6e7d2a71-4fca-50ab-a2ba-f9379bde799a', '108f2751-96a4-5895-8e12-9ee5aedb31df', 'Correct: Integration merges sources.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('6fc3d5cf-6915-52a1-8f28-cd9bc3c1f6df', '339ebd22-cc4e-57ef-baf9-b02400f327d7', 'Correct: Transformation prepares data.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data is retained. | Option D: Routing is networking.'),
('b660cab1-665a-5316-bb6d-e846d11358c0', '6d6dd6d3-6895-5d3b-aa51-a7de9a00ded5', 'Correct: Bad splits distort evaluation.

Why other options are incorrect: Option B: Splits can harm results. | Option C: Encryption is separate. | Option D: Labels remain.'),
('82def5a2-201f-59a5-9cce-52415071e0c5', '8b065f4d-48d9-5422-b78f-8d5f63cba4cc', 'Correct: TF-IDF weights word importance.

Why other options are incorrect: Option B: Encryption is security. | Option C: Latency is networking. | Option D: CPU speed is hardware.'),
('9d9dd8d2-25a1-51fd-aec0-1e87e19c6672', '7a344f83-18f9-5209-963d-c9769d754af7', 'Correct: POS tags grammatical roles.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('a0c247b8-6840-531d-a97e-dc20fe098f55', 'ed1bac0e-4c73-5da4-8dc1-984ed18c6974', 'Correct: OOV handling maintains robustness.

Why other options are incorrect: Option B: Unseen words occur. | Option C: Encryption is separate. | Option D: Labels remain.'),
('ac29d75e-69b0-5eee-b624-29f0c75e1cf3', 'c3679c9e-da60-5ebb-ae8c-2e5e67492e0d', 'Correct: Heatmaps visualize correlations.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('6a9d8bc8-2be7-521d-8c27-2076f2e89b96', 'ce9b2abd-5406-5504-a008-1f9eb4430050', 'Correct: Missingness can indicate issues.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('36f08169-f9bb-5c5e-81a0-2b98e81f1f7c', '159122e9-2705-5ac0-894c-16a3cadd0c15', 'Correct: Aggregates can obscure patterns.

Why other options are incorrect: Option B: Summaries can hide structure. | Option C: Encryption is separate. | Option D: Labels remain.'),
('8f9cf872-abf1-5be7-8c2e-35a71b8955d2', '34f9b5d6-80a3-5f4c-ab8d-efc3dc916898', 'Correct: Bounding boxes localize objects.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('f353e30e-e68c-514b-9ed3-221281967bfb', 'cde5e831-b301-52ac-bdc9-b423acb49469', 'Correct: Semantic segmentation labels pixels.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('f941aa7c-a97b-56b7-938f-f24854389003', '48fa1e63-0827-576f-8065-ae21596fee4d', 'Correct: Label quality affects learning.

Why other options are incorrect: Option B: Annotations matter. | Option C: Encryption is separate. | Option D: Labels remain.'),
('59517186-b6cb-5ca7-bb5f-370999c1452f', 'acd783e1-d959-5adc-838f-cb479c850a4f', 'Correct: SVMs maximize margin.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('3fc39b4c-121c-5037-86df-306a9c7418d7', '55d52ac8-d059-5dc1-9906-5a3b869da1cb', 'Correct: Regularization reduces overfitting.

Why other options are incorrect: Option B: It can increase bias. | Option C: Encryption is security. | Option D: Routing is networking.'),
('3278e1c1-68d4-569e-b395-a65fa4041b33', '168c5052-a9ff-5118-9223-4c1c9f4655dd', 'Correct: False positives reduce usefulness.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Labels remain. | Option D: Training continues.'),
('42829219-3bb3-5a43-a564-3091f49a5468', '96fb61d4-cd89-52e4-bc14-2d31b482917d', 'Correct: Warehouses store structured analytics data.

Why other options are incorrect: Option B: Images are media. | Option C: CSS is styling. | Option D: Instructions are hardware.'),
('aabfaa1f-5497-50f6-a437-cf7f26d63614', 'c4973b5e-cdad-5e9f-a07f-ee17bd17405b', 'Correct: Distributed FS scales storage.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('97ee73ac-7184-56fa-b33e-c1e0a5194d82', 'e60f09d6-bd86-512a-9fe9-df98cb7ecaa8', 'Correct: Skew causes load imbalance.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Processing continues.'),
('0245a055-df2a-5821-90c8-e4f5ad7a012b', 'fb74eb37-1a96-5d1b-a14c-ec9ddbed350f', 'Correct: Voting combines predictions.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('213a73a8-68be-5c1a-be1f-5d03da4ca044', '87d44de3-2b21-5d33-b35f-2186238d1794', 'Correct: Impurity reduction measures importance.

Why other options are incorrect: Option B: Encryption is security. | Option C: Latency is networking. | Option D: CPU speed is hardware.'),
('fc8ddf8e-d089-5661-9682-cdc312b51275', '9853172c-bc89-5c17-993d-b13ef80d6bc9', 'Correct: Complex ensembles reduce interpretability.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('47dab892-a897-54ba-b05e-e0247e99c10b', '9da9085e-0eb7-52f5-82da-2129838cc870', 'Correct: Containers ensure consistency.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('d5646f7d-0d41-50ab-b74f-2a7da99d9332', 'f414a9b4-5501-5c40-a82b-ef6719f71436', 'Correct: Feature stores ensure consistency.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Features remain. | Option D: Styling is presentation.'),
('bab45a6c-35ce-5ee3-be33-fb592bb88a64', '97c8d151-f6d2-5e40-b549-e49274904c0c', 'Correct: Online metrics reflect reality.

Why other options are incorrect: Option B: Offline metrics can mislead. | Option C: Encryption is separate. | Option D: Labels remain.'),
('7fc05a7f-39e0-532b-a15e-6a8b06df300e', '344830e7-225d-5d1c-8ee7-5f62a7925a7d', 'Correct: Association rules find co-occurrence.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('fa2bc9bf-cf69-5c11-8cdb-d91f1c562763', 'ddc4aece-aa96-5e5c-8285-59a4179db392', 'Correct: Silhouette measures cluster quality.

Why other options are incorrect: Option B: Encryption is security. | Option C: Latency is networking. | Option D: CPU speed is hardware.'),
('96bcf9e6-88d4-5d59-89b4-9733d4a4c129', '89bc12b1-0df1-563f-a203-3c72845fcb42', 'Correct: Lack of labels complicates evaluation.

Why other options are incorrect: Option B: Labels are often absent. | Option C: Clusters matter. | Option D: Evaluation is useful.'),
('135e777d-41d1-5218-8ca8-e36a02f517d1', '2fd25967-b42f-529a-8d5e-f455429ad732', 'Correct: Accountability assigns responsibility.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('815d6c23-b661-5a18-aee5-5218907f44f3', '3c93e3ad-e549-5e1c-a7cf-64bf31a2aad1', 'Correct: Federated learning keeps data local.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Styling is presentation.'),
('a96bd7e2-c63c-51f5-b61d-93669fb2041d', '24cd202b-5809-5aac-89f4-e6ebe60c038c', 'Correct: Fairness definitions can conflict.

Why other options are incorrect: Option B: Definitions vary. | Option C: Encryption is separate. | Option D: Labels remain.'),
('c5b3d2da-9dbd-5243-8db9-5727b0084b27', '8adf41c5-a6a8-5b78-9a17-5cea9822de67', 'Correct: R-squared measures explained variance.

Why other options are incorrect: Option B: Encryption is security. | Option C: Latency is networking. | Option D: CPU speed is hardware.'),
('83557d68-dcbd-5c40-a623-0d5b477d34cf', '33a42a84-d3b9-5897-8a90-877747510aee', 'Correct: k-fold rotates validation subsets.

Why other options are incorrect: Option B: k subsets are used. | Option C: Encryption is security. | Option D: Routes are networking.'),
('101b52df-768c-5f33-b148-0aff3016a5ac', '531e1175-6370-561b-b162-6aea585b5464', 'Correct: Test tuning leaks information.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Labels remain. | Option D: Evaluation continues.'),
('c5c65b51-573f-5cbf-aea4-7b029f3a257b', 'ac45b168-5465-5a24-adf8-34bbf124510c', 'Correct: Regression predicts continuous values.

Why other options are incorrect: Option B: Classification predicts labels. | Option C: Text is a data type. | Option D: Images are a data type.'),
('4fed755a-8b43-5a1b-892e-3771dcc86674', '4dd1af3f-1910-5f5f-b3ac-11e26f2ff09d', 'Correct: Classification predicts classes.

Why other options are incorrect: Option B: Regression predicts continuous values. | Option C: Text is a data type. | Option D: Images are a data type.'),
('b2870254-d81a-5582-a98a-dcf1c357c0b9', 'dacf3cad-7343-5791-9dda-5273401aed61', 'Correct: Categorical features represent categories.

Why other options are incorrect: Option B: Categories can be non-numeric. | Option C: Missingness is separate. | Option D: Encryption is security.'),
('f0a508a2-559e-57ad-a6c5-481f105b8000', 'ad6c2100-f16c-52e0-a7b9-36551891ffb7', 'Correct: Scalars are single values.

Why other options are incorrect: Option B: Lists are vectors. | Option C: Matrices are 2D. | Option D: Tables store data.'),
('f434bb34-6d25-5bc0-93bb-05587e4ee72c', '7e55890d-413d-5339-8fcf-01dac393a78e', 'Correct: Hidden layers are intermediate.

Why other options are incorrect: Option B: Input is separate. | Option C: Output is separate. | Option D: Tables store data.'),
('e6aaadb0-267d-5046-b2c7-3c8a3adf4ce8', 'c71aacaa-948a-5b0e-bf7a-ed2dc5e81b78', 'Correct: def defines functions.

Why other options are incorrect: Option B: class defines classes. | Option C: import imports modules. | Option D: return exits functions.'),
('0159483c-9d40-5446-b135-3e0492fa1eb9', '1db935d6-6c58-5667-b139-07ed993c7df7', 'Correct: Language models predict tokens.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('85eee16f-1243-5343-abb7-8d7934dc3f57', '5890bf95-70b5-5672-b5fd-825ad333720c', 'Correct: Data comes from many sources.

Why other options are incorrect: Option B: CSS is styling. | Option C: Registers are hardware. | Option D: Cables are physical.'),
('c02b6f58-6256-5a26-a726-82b36f0088a9', 'ab2d5bc9-e0d2-5cfe-acac-693b0289f35f', 'Correct: Normalization standardizes text.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routing is networking. | Option D: Scheduling is OS.'),
('9c342b7e-4071-5e98-9753-b98f66a63851', '07251cdc-be3a-5562-aad0-610a36dc1044', 'Correct: Line plots show trends.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('3c05e75d-1a02-5296-9a31-febc5c38baf3', '2f336524-8026-5b06-b3f0-b9d2877c43bc', 'Correct: Models often require fixed sizes.

Why other options are incorrect: Option B: Image sizes vary. | Option C: Encryption is separate. | Option D: Labels remain.'),
('05571556-f34f-59b9-b75a-27530e5724d2', '14988bf4-49b5-582e-80a3-e812dae9e301', 'Correct: Examples pair features and labels.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('1c777321-3ef7-58bb-b841-5b3fb8c36e63', 'bbde68dc-796c-51d5-8b95-0e89c4600768', 'Correct: Batch processing uses scheduled groups.

Why other options are incorrect: Option B: Streaming is per event. | Option C: Batch is not real time. | Option D: Images are media.'),
('74d4e6ad-45ce-5680-ac94-43d330971aa3', '31c6d57c-ed94-5548-89cd-4b70bf7405e7', 'Correct: Ensembles improve robustness.

Why other options are incorrect: Option B: Encryption is security. | Option C: Latency is networking. | Option D: CPU speed is hardware.'),
('346a61ea-48f6-584c-866e-cd8867c3ee51', '738b8ec2-2edb-5fe0-9b72-5f753d7cbdb1', 'Correct: Versioning supports reproducibility.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('f3d1e207-9e1f-53b9-9ed3-14ba0e20a1e8', '2af3b3ba-0db0-5dee-9177-0191fe7769c2', 'Correct: Topic models discover themes.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routing is networking. | Option D: Styling is CSS.'),
('bf1df018-84ef-5e5b-a534-b6ad1fd99cc0', '153df311-5178-536a-80cc-ebfbd81ded6b', 'Correct: Explainability clarifies decisions.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('1d43bd15-d9cc-54e6-9fd5-4f646f47f564', '88e4dc23-e1fe-554b-8449-766fb7347d90', 'Correct: Baselines provide comparison.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('b1695387-7d32-5c0b-b41a-ad68501a5ff4', '88a020e9-75b6-5305-b125-bb6d20a997a9', 'Correct: Misaligned metrics harm outcomes.

Why other options are incorrect: Option B: Metrics matter. | Option C: Encryption is separate. | Option D: Labels remain.'),
('818fc058-9c81-5a2f-aad6-effe8e7ff4ef', '2df02e59-e8e9-5bb8-a9db-c87fcee7dc2d', 'Correct: Interactions model joint effects.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('9436b25d-1d06-5d35-b112-e8cdc559efa6', '5b1aafed-0ea7-551c-9265-6a494a67d081', 'Correct: Eigen decomposition informs PCA.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('7d2a8a6e-d21a-52f2-ba1c-6ad0ce2464b7', '0e319c3a-292c-55f0-bc82-c40d6c702683', 'Correct: Batch size affects gradient noise.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Layers remain. | Option D: Training continues.'),
('7fa0078b-a204-58b3-bc78-9172a9545f79', 'e5e95ea7-a829-5a89-a09d-00e5ab9ed008', 'Correct: Modular code supports production quality.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Labels remain. | Option D: Training continues.'),
('43cf4265-c541-5ec1-86db-5a2208774376', 'd52b8b6d-1001-5468-a0cd-c253621998be', 'Correct: Pretraining learns transferable features.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Layers remain. | Option D: Training continues.'),
('df68a1cd-a320-5df6-b757-3bf59e0c441b', 'ca9aff73-6671-5a36-9e4c-caf9ea795da1', 'Correct: Documentation supports reproducibility.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('aae99d13-866e-5ddb-b77e-1d8a6199ebba', 'cb0fa871-658f-50a2-a07d-eff8071e901e', 'Correct: Subword tokens handle rare words.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Words remain. | Option D: Training continues.'),
('9f86280b-ff1f-53bd-ae6d-c1d49e796459', '35ecd399-18e7-5f2c-a70c-3cdf30170741', 'Correct: Validation avoids false conclusions.

Why other options are incorrect: Option B: EDA can mislead. | Option C: Encryption is separate. | Option D: Labels remain.'),
('d96931b7-7d5a-538c-b583-c2ebab6022be', '5730c370-dd11-5bdf-a5c4-4f3b26e72a23', 'Correct: Rare classes cause imbalance.

Why other options are incorrect: Option B: Classes are often imbalanced. | Option C: Encryption is separate. | Option D: Labels remain.'),
('26a06ab8-02ce-5bd4-bb49-21f105786baa', '3cf19ac0-a7fc-5f80-a85d-c0e4fa1aa1e0', 'Correct: Weighting addresses imbalance.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Labels remain. | Option D: Training continues.'),
('cc16f54f-3b96-5806-89f2-b4a8aa0be7c5', '6d4cae16-33eb-570d-8067-9eada528773d', 'Correct: Schema-on-read adds flexibility.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Processing continues.'),
('4674fbf5-de20-56f9-b537-eb469d3f0d8a', '4f2b02a5-d6a3-5752-b7b3-53d1b17d705c', 'Correct: Diversity improves ensemble gains.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Labels remain. | Option D: Training continues.'),
('f98cb7bb-3ffd-5a9f-8c6f-350a62e63724', 'bf1932ba-3f29-51c6-a1fb-249cb6598fea', 'Correct: Reproducibility supports debugging.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Serving continues.'),
('c0674804-86d3-50ae-88d8-a549e51d26c0', '268e41ca-3ea1-58c3-8714-738f5d67f7d7', 'Correct: Unsupervised features capture structure.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Labels remain. | Option D: Training continues.'),
('7ce1468a-0b82-5578-902d-d42a9e4fe599', '15863bdf-2a28-5742-b354-ee5fe8b35e18', 'Correct: Consent supports ethical and legal use.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Data remains. | Option D: Training continues.'),
('d568fbc5-fe02-5e45-b27b-9d1383b3ba6f', 'fbbb76f9-baa9-5b7f-8dd9-412c54eeb416', 'Correct: External validation checks generalization.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Labels remain. | Option D: Evaluation continues.'),
('1473b8e1-c58a-5b83-a7ee-e36b5ce53335', 'f7e99e8e-0d5f-5374-a1dd-395e044f6603', 'Correct: No target labels are given; structure is discovered from the data.

Why other options are incorrect: Option A: Labeled prices make this supervised regression. | Option C: Labeled spam/ham makes this supervised classification. | Option D: Reward feedback defines reinforcement learning.'),
('6ca61d70-25c2-594e-9612-bf3d2a7ba38d', '5ed3f7af-20d9-5d17-a466-0cd04b6fa0e4', 'Correct: CRISP-DM order: Business Understanding, Data Understanding, Data Preparation, Modeling, Evaluation, Deployment.

Why other options are incorrect: Option B: Deployment is the final phase. | Option C: Modeling follows Data Preparation. | Option D: Evaluation follows Modeling.'),
('5fc05a5c-5710-55f0-9e47-12427f7e060b', '9512ce9e-91d1-589e-bff8-35b6436e1db0', 'Correct: Averaged over all problems, all algorithms perform equally, so suitability depends on the task and must be tested.

Why other options are incorrect: Option A: No such universal superiority is implied. | Option B: The theorem says nothing about data quantity being useless. | Option C: No algorithm class is universally optimal.'),
('b335d9c2-a8b4-5359-a818-35dd36d60f47', '96ebfe7c-2c0c-5546-bbb2-fcf4af706416', 'Correct: Binning groups continuous values into ranges.

Why other options are incorrect: Option A: That is mean imputation. | Option B: That is standardization. | Option D: That is one-hot encoding.'),
('1fb2929b-e251-5c39-9017-83052292842d', '716bb233-f373-5284-b3b5-545cc83bcbc1', 'Correct: Filter methods score features (e.g., chi-square, correlation) before and independent of modeling.

Why other options are incorrect: Option A: Wrappers search subsets by repeatedly training a model. | Option C: Embedded methods select features during model training. | Option D: Bagging is an ensemble technique, not feature selection.'),
('cbf942e9-69d3-52f8-a8ff-931b37afd0f9', 'eccddd87-3480-5bbc-a64a-1dbf8270ee35', 'Correct: The L1 penalty''s geometry produces sparse solutions with zero coefficients.

Why other options are incorrect: Option B: It penalizes, not inflates, coefficient size. | Option C: Scaling is a separate preprocessing step. | Option D: L1 acts on coefficients, not rows.'),
('e09c0efa-2fe3-598e-8de6-0cac5ca98b8f', '393948af-07b7-5a8e-b66c-423db7a38adb', 'Correct: Standard deviation = sqrt(variance), in the same units as the data.

Why other options are incorrect: Option A: Squaring the standard deviation gives variance, not the reverse. | Option B: That is the mean. | Option C: That is the range.'),
('ace2fb1f-f063-53a4-9808-ee6a8835502a', '23585cf4-7b05-506b-90aa-6b9e5aa37ffa', 'Correct: Independence means the joint probability factorizes into the product.

Why other options are incorrect: Option A: Addition applies to mutually exclusive events'' union. | Option B: Division is not the joint probability. | Option D: Subtraction has no role in the joint.'),
('175c5a01-1f55-5acd-91b4-1940272d81b3', 'c5758477-3f6d-57dc-a3e9-4eac6f47f4b3', 'Correct: Softmax yields a probability distribution; cross-entropy compares it to the one-hot target, and their combined gradient simplifies to (p − y).

Why other options are incorrect: Option A: Softmax outputs are already normalized to sum to 1. | Option C: Cross-entropy is used for classification. | Option D: Gradients are still required for training.'),
('58c2c1a0-7c33-5fb1-995a-db1f5fd88772', '41c542ee-ff58-5121-8571-e5c778a00724', 'Correct: ReLU returns x for positive inputs and 0 otherwise.

Why other options are incorrect: Option B: That is the sigmoid. | Option C: That is tanh. | Option D: Squaring is not an activation of this kind.'),
('5c4d021f-61aa-5219-a51f-357a19a9ad8d', 'b4e96892-ad1f-51b6-8f56-c497bff37b82', 'Correct: Softmax exponentiates and normalizes scores into probabilities.

Why other options are incorrect: Option A: Thresholding, not softmax, yields hard decisions. | Option B: Outputs are positive probabilities. | Option C: Gradients are computed in backpropagation.'),
('c219e51a-b064-5673-8ad1-4811a329f8a5', 'a68430f0-ef81-50fd-8961-08b79d7b3828', 'Correct: Symmetry is never broken, so neurons in a layer remain identical.

Why other options are incorrect: Option A: Loss remains finite. | Option B: Backpropagation still runs; it just gives symmetric updates. | Option D: Learning rate is a separate hyperparameter.'),
('1de1bc83-3f80-58e3-bb1b-04afb8736f91', '58b0882c-4cf1-5817-94e5-98ef8a718d40', 'Correct: head() returns the first n rows (default 5).

Why other options are incorrect: Option A: tail() returns the last rows. | Option C: describe() gives summary statistics. | Option D: info() gives column types and non-null counts.'),
('3f6c99b6-a1ba-5f74-a85a-6c8aa9d1fb33', '6dcf95d9-9d77-5b3b-9413-50f66d07574d', 'Correct: isnull() gives booleans; summing counts True values per column.

Why other options are incorrect: Option B: Row count is len(df). | Option C: That would be df.sum() over values. | Option D: Duplicates use df.duplicated().'),
('c94fc61a-1c1d-50c9-b3ec-3b73b23ce67b', '70afbd70-edc1-5bc4-a815-67fa7b8b4af4', 'Correct: Ambiguity between view and copy makes the write unreliable; use df.loc[mask, ''b''] = 1.

Why other options are incorrect: Option A: The type is unchanged. | Option B: Boolean masks are standard. | Option C: Rows are not deleted.'),
('f8d9fecb-8f20-5a94-b2f3-fd356985cc63', '7a9c4fcc-4859-5743-b625-b86d427d67dc', 'Correct: Gated memory cells preserve information across many time steps.

Why other options are incorrect: Option A: That is not the LSTM''s purpose. | Option B: LSTMs still need data. | Option D: LSTMs do not reduce multiplication cost.'),
('e3f0c5ab-5050-5d2f-a4d7-bace2820eba8', 'fc159a28-65cf-5bec-aa72-8365b561f44b', 'Correct: BERT masks tokens and predicts them using bidirectional context.

Why other options are incorrect: Option A: Autoregressive generation is used by GPT-style models. | Option C: Contrastive clustering is a different objective. | Option D: Reinforcement fine-tuning is a later alignment step.'),
('85338cb0-fc67-5253-a0a1-3234cb32a2d4', '5db6d871-3c1e-5aec-b3cf-7e7806604e11', 'Correct: Pairwise interactions give O(n²) time and memory.

Why other options are incorrect: Option B: Transformers are not recurrent. | Option C: Positional encodings are added once per input. | Option D: Softmax does not sort.'),
('cb44ebca-3e3d-5d20-86ef-f4427ab8a9d2', '95d691f9-2b9a-5f63-b8b4-231a9ba7f263', 'Correct: Deduplication drops repeated records.

Why other options are incorrect: Option A: Imputation fills missing values. | Option B: Normalization rescales values. | Option C: Binning groups values into intervals.'),
('84209dad-253c-58b1-b18a-86c6add9ec3c', '8508ba28-363c-598f-934d-069a4a9096af', 'Correct: The median is not pulled by extreme values.

Why other options are incorrect: Option A: The mean is sensitive to outliers. | Option B: Maximum values distort the distribution. | Option D: Zeros distort the distribution.'),
('3eb301ce-3755-591c-b621-1f3e65f66ec3', 'da241d94-126c-5155-a148-b2f1d62c5003', 'Correct: If the reason for missingness relates to the true value, observed means are biased.

Why other options are incorrect: Option A: The mean of observed values can be computed. | Option C: MNAR means values are missing. | Option D: Mean imputation usually reduces variance.'),
('09faf901-bf6f-5e2b-a8f4-6003cb1cb813', 'b9a5ae0e-35d8-5c6c-b66e-f06768751a25', 'Correct: It maps source-language text to target-language text.

Why other options are incorrect: Option B: That is POS tagging. | Option C: That is named entity recognition. | Option D: That is sentiment analysis.'),
('a5bdf1ed-ba4f-5f23-8fe1-5a95e04e6b52', '6b80bfe5-ff6e-57fb-ada3-4aacd82d559d', 'Correct: Bigrams and trigrams preserve local word order.

Why other options are incorrect: Option A: N-grams can be words or characters, not only single characters. | Option B: They capture local, not long-range, context. | Option C: Sentiment is a separate task.'),
('4f3f65b7-729f-58a6-91ec-c032d04ff7fa', '9c1fefa3-1d78-56e6-82e9-99b964cbfce6', 'Correct: Normalizing by vector length focuses on term proportions.

Why other options are incorrect: Option A: It does not require equal length. | Option B: It works on real-valued vectors. | Option D: Values range from −1 to 1 (0 to 1 for non-negative counts).'),
('d06379dc-c96f-5d87-b9cc-c8db9c1d0f02', 'b2425cfe-9845-5d5c-86f8-e63789cd6653', 'Correct: Bars compare magnitudes of discrete categories.

Why other options are incorrect: Option A: A histogram or KDE shows density. | Option C: A heatmap shows correlations. | Option D: A box plot shows quartiles and outliers.'),
('8dc859b0-da6e-5999-9a44-787e2b1963f7', '3b1b00e0-e790-5f06-bb63-e5bcdc1e1cbd', 'Correct: Positive skew means a longer right tail; negative skew a longer left tail.

Why other options are incorrect: Option B: That is variance or standard deviation. | Option C: Missingness is counted separately. | Option D: That is correlation.'),
('afe3f37b-b982-591f-8fbb-b0689349a573', 'b10d1e17-af96-50b0-aa9c-bb6c82dbe3b0', 'Correct: Lurking group-level variables and unequal group sizes can flip aggregate trends.

Why other options are incorrect: Option A: Correlation does not imply causation. | Option B: Outliers do not always invert slopes. | Option C: Larger samples generally reduce variance.'),
('a009e862-523e-5cb0-8b2c-86dab1cdc29c', '85d4abba-14e7-5b58-afa1-5fb1c4290b87', 'Correct: RGB images store three intensity channels per pixel.

Why other options are incorrect: Option A: Cyan alone is not a full model. | Option B: Binary is for black/white images. | Option D: Hue alone cannot represent a full image.'),
('c332304e-778e-5745-bb0c-904d90ceca28', '7e213b5e-98bc-5f3b-8ef1-0776d81eccba', 'Correct: IoU = area of overlap / area of union of two boxes.

Why other options are incorrect: Option A: IoU is not a photometric measure. | Option C: Accuracy is a separate metric. | Option D: IoU compares regions, not pixel totals.'),
('bb049743-19a4-5570-8fb6-ac32e9ddde3e', 'b3728f72-e53b-5565-a82d-8bcfd052735e', 'Correct: It keeps the highest-confidence box and suppresses highly overlapping duplicates.

Why other options are incorrect: Option B: Resolution is unaffected. | Option C: Normalization is preprocessing. | Option D: Augmentation happens during training.'),
('97ad5a71-5d9a-58d9-ac2f-d83ab644e7fe', '3ec10126-58a8-5fc8-9fae-2bf8252d42f0', 'Correct: KNN is instance-based and votes among neighbors.

Why other options are incorrect: Option A: That describes linear models or SVMs. | Option B: That describes decision trees. | Option C: That describes K-means.'),
('9d9bdfa4-3bf2-59ef-9a0c-8ecd0518d148', 'd709d8f0-903c-5158-8505-d323e3222142', 'Correct: This simplifying assumption makes likelihood computation tractable.

Why other options are incorrect: Option A: Perfect correlation contradicts independence. | Option B: No uniform distribution is assumed. | Option D: It also handles categorical features.'),
('c801a980-a263-5c0b-ad7d-e06aec6d3a17', 'da8250ef-20b9-50c5-840c-2dfe4621f86b', 'Correct: Unscaled large-range features overwhelm distances.

Why other options are incorrect: Option A: They accept numeric features. | Option C: Gradient computation is unrelated. | Option D: Scaling does not change the task type.'),
('d42ece50-613a-5f70-965b-0a5b744ed7ac', 'd32020e2-636a-5410-9e3f-9237bdbc17c5', 'Correct: HDFS is Hadoop''s distributed storage layer.

Why other options are incorrect: Option B: Not a real expansion. | Option C: Not a real expansion. | Option D: Scheduling is handled by YARN.'),
('18fdc610-ee8c-52fa-bbb6-0b09e090a955', '28c0e928-a41c-5bc6-a03e-1bec62602785', 'Correct: Shuffle routes all values of a key to the same reducer.

Why other options are incorrect: Option A: Reading input happens in the map stage. | Option B: Compression is optional output handling. | Option C: Block splitting is done by HDFS.'),
('b4792c44-8d0c-5e02-b415-befa4eab475d', 'baf49e3c-b73e-58d9-b05f-effcc6473f07', 'Correct: Local pre-aggregation cuts network traffic.

Why other options are incorrect: Option A: Reducers are still needed. | Option B: Encryption is not its role. | Option D: Mapper count depends on input splits.'),
('80040d6d-f52f-55ea-86e6-1421a5f065c3', '699548bb-1e9d-56f3-aaa6-1d169b16f844', 'Correct: AdaBoost sequentially reweights misclassified samples.

Why other options are incorrect: Option A: Random forest uses bagging. | Option C: K-means is clustering. | Option D: PCA is dimensionality reduction.'),
('871238f7-d3bb-575d-a2e8-4cac77b7480f', '7eb1a9d6-1ce1-5b8a-9e98-470a879c3ac1', 'Correct: About 37% of rows are left out of each bootstrap sample, enabling a built-in validation estimate.

Why other options are incorrect: Option B: Missingness is unrelated. | Option C: The test set is chosen separately. | Option D: Outliers are not removed by bagging.'),
('011eb89c-d77e-508e-ac0e-5d7741400a04', '85c8b227-d85e-5f74-8d7f-4ae6da09ec85', 'Correct: Averaging cancels random variation, not shared systematic bias.

Why other options are incorrect: Option A: The loss is typically the same. | Option B: Depth is a separate hyperparameter. | Option C: Bagging resamples rows, not features (unless random subspace).'),
('5d32b476-e9e5-5eb3-bf6f-483d5da10351', 'fbdc14ca-d019-5cc5-8c3c-d19022469d6d', 'Correct: Batch inference processes large sets offline.

Why other options are incorrect: Option A: That is online/real-time inference. | Option B: That is mini-batch training. | Option D: Encryption is unrelated.'),
('54cb5b4f-3f5f-52cc-852e-8c9870057fc3', 'a583c892-095f-557a-8153-395950c108d2', 'Correct: Limited exposure allows detecting problems early.

Why other options are incorrect: Option A: That is a big-bang release. | Option C: Canary traffic is live. | Option D: It concerns release strategy, not training.'),
('bd6c084d-fa5a-5e17-93f1-fd64dbb64cdd', '756f82f0-729c-5a29-9440-35dcf1cab32a', 'Correct: Inconsistent feature logic gives the model inputs it never saw in training.

Why other options are incorrect: Option B: Hardware does not change feature semantics. | Option C: Weights do not decay spontaneously. | Option D: That causes optimistic evaluation, not skew.'),
('916860fe-8ef9-5b22-88e4-6b8d6e46aaf6', 'a1e4a3ab-1e2e-5f1a-a5fb-327b9a050eb7', 'Correct: Centroids are recomputed as cluster means each iteration.

Why other options are incorrect: Option A: Centroids are central, not extreme. | Option B: K-means uses no labels. | Option C: Clusters have no labels to take a median of.'),
('b20a9fe2-d369-5ab2-9f7c-5cba001a79ee', 'e4077a34-f5a8-5198-b74c-135f2d0277be', 'Correct: t-SNE embeds points so near neighbors stay near.

Why other options are incorrect: Option A: Regression predicts values. | Option B: Apriori mines association rules. | Option D: Random forest is supervised.'),
('990f92ae-a468-5bdb-8db6-02e860de67a6', '00ba34bd-2155-5c68-9843-d949daecc04f', 'Correct: Points not reachable from dense regions are marked noise.

Why other options are incorrect: Option A: DBSCAN has no centroids. | Option C: It is unsupervised. | Option D: Scaling is left to the user.'),
('00d6d617-e08c-5b38-9aff-a8039070927f', '299c6dd2-aad8-5ad0-89cc-59d8d402bd55', 'Correct: Anonymization protects individuals'' identities.

Why other options are incorrect: Option B: It does not add data. | Option C: Speed is unaffected. | Option D: Labeling is a separate task.'),
('17fe6af9-1dc8-526a-9da0-dd9750a932a2', '0bc6570e-851c-572c-abe2-932835862677', 'Correct: Attackers exploit model responses to infer private training inputs.

Why other options are incorrect: Option A: Not what the attack does. | Option B: That is compression. | Option C: That is optimization.'),
('e4c392fc-bd95-5232-a4c7-40f5bafb6210', 'a6768959-8b15-5b88-a12c-73e9814e259a', 'Correct: Correlated variables (e.g., zip code) can reintroduce the bias.

Why other options are incorrect: Option A: Models train fine without it. | Option B: Features and labels both matter. | Option D: Protected attributes can strongly affect outcomes through bias.'),
('1154a6d8-7fb9-52af-be0c-441320b6a4cb', '2b21b57e-e58d-536b-a9cf-e648d1931713', 'Correct: High bias means the model is too simple to capture the pattern.

Why other options are incorrect: Option A: That signals high variance/overfitting. | Option C: That also signals high variance. | Option D: Perfect recall is unrelated to bias.'),
('9bbf9cae-812e-5ea6-ad69-ae1e563112d9', '99889410-b755-54db-9b4d-cc2d5bf73b9c', 'Correct: Training must precede testing in time to mimic real forecasting.

Why other options are incorrect: Option B: Time series have targets. | Option C: Shuffling does not alter the data itself, it breaks the temporal order. | Option D: k-fold can be computed; it is just invalid here.'),
('84fe8b21-4877-58ee-89b6-5bc1008748f3', '2270aa76-f478-5705-b07a-f37d82468eb1', 'Correct: Full-duplex supports simultaneous bidirectional flow, as in a telephone call.

Why other options are incorrect: Option A: Simplex is unidirectional only. | Option B: Half-duplex allows both directions but only one at a time. | Option D: Broadcast is one sender to many, not two-way.'),
('9d7b6338-8114-5e4d-9604-43fcbbc9eee3', '011c14b4-9609-5b01-ad73-d8da0f0ccb13', 'Correct: bps is the number of bits transmitted each second.

Why other options are incorrect: Option A: Frequency is measured in hertz. | Option C: Voltage is an electrical property. | Option D: Attenuation is measured in decibels.'),
('f5938a14-3f9a-5a33-b9a6-53a7c818b2e6', 'e47f3e62-e483-5ab6-99c9-b7440142aeac', 'Correct: Modem = modulator-demodulator, converting between digital and analog.

Why other options are incorrect: Option B: IP assignment is DHCP. | Option C: Name resolution is DNS. | Option D: Packet forwarding is routing.'),
('d86a232d-677c-58c0-9618-8c341c5dd54b', '14a0d2c9-eabc-5c7b-bbfc-faab78c9d1a9', 'Correct: Twisting makes interference affect both wires equally so it cancels; it also reduces inter-pair crosstalk.

Why other options are incorrect: Option A: Strength comes from the jacket, not the twist. | Option B: Light travels on optical fibre. | Option D: Modems convert, not twisting.'),
('9beafb24-c672-5dc8-bf2e-4efc348973c1', '21e319da-a61e-5fb4-8da9-3264ad6d900c', 'Correct: Fibre carries light, not current, so EMI does not affect it.

Why other options are incorrect: Option A: Coax has shielding but not immunity. | Option B: UTP is susceptible. | Option D: Radio waves are affected by other emitters.'),
('9fe68b54-e7c4-5aee-8af9-d1d32da20a83', '1aee016d-97c5-5c7d-98a9-00ae6cacda7a', 'Correct: A compiler is a software tool; the five components are sender, receiver, message, medium and protocol.

Why other options are incorrect: Option A: Sender is a component. | Option C: Protocol is a component. | Option D: Receiver is a component.'),
('678de7e3-c835-5af5-afcc-078b83d06719', '13e0e805-ccae-5fef-b349-c9800ba45732', 'Correct: Attenuation is signal weakening over distance, corrected by amplifiers or repeaters.

Why other options are incorrect: Option B: Delay is latency. | Option C: Random noise is distinct. | Option D: Shape change is distortion.'),
('19de000c-dafe-55f6-841e-88ad614520e6', '0c122a97-4074-546f-9684-ebb24c005c77', 'Correct: Multiplexing lets multiple streams share one physical link.

Why other options are incorrect: Option A: Error detection uses CRC or parity. | Option B: Encryption is security. | Option D: Boost is amplification.'),
('0bae64ea-0061-5859-9cfa-0a9194dd4c85', 'e784c57c-238f-5041-8607-a70c9e38e57a', 'Correct: Analog bandwidth is the frequency range the channel can carry.

Why other options are incorrect: Option A: Length affects attenuation, not bandwidth. | Option C: Device count is unrelated. | Option D: Error rate is separate.'),
('ef441103-0078-5fd0-bc34-85d1bef06703', 'e691fbe1-6934-5b66-a6ad-525b83ff21d6', 'Correct: Digital has discrete levels (0/1); analog varies continuously.

Why other options are incorrect: Option B: Both have frequency content. | Option C: Propagation speed depends on medium. | Option D: Digital travels over copper and wireless too.'),
('4b0522a0-f018-5479-b998-ba7a2da81397', '644f597f-2808-576b-8fb6-9f86cf1577f4', 'Correct: A protocol defines format, timing and error handling for exchange.

Why other options are incorrect: Option A: Cables are media. | Option C: Protocols are rule sets, not error codes. | Option D: Amplifiers are devices.'),
('500a870f-f3d7-57bb-8a22-22d8204da477', '99025eb2-e29c-5ba6-b442-d58f489d59a8', 'Correct: Throughput is actual achieved rate after overhead and congestion; bandwidth is the nominal maximum.

Why other options are incorrect: Option A: That is bandwidth. | Option B: They differ. | Option D: That is error rate.'),
('415b112b-fd23-5106-b475-0d0c9b2da2b9', '9a7fa02f-80ce-55ca-a746-349efd05ebd8', 'Correct: Simplex is one direction only; the keyboard always sends to the computer.

Why other options are incorrect: Option A: Telephone is full-duplex. | Option C: Walkie-talkie is half-duplex. | Option D: Video call is full-duplex.'),
('9264221d-a579-5ce3-8ea8-5a1c492add6f', '90ba7379-f361-5418-a104-e353d6b5abc0', 'Correct: Half-duplex allows both directions but only one at a time, like a walkie-talkie.

Why other options are incorrect: Option A: Radio broadcast is simplex. | Option C: Telephone is full-duplex. | Option D: Keyboard is simplex.'),
('f8004df3-78e7-58cc-ab65-7b6d9444629d', '037f3f0f-01a2-554e-96db-04b2f5e0fbe9', 'Correct: Guided media (copper, fibre) confine the signal to a physical path.

Why other options are incorrect: Option B: That is unguided media. | Option C: Infrared is unguided. | Option D: Satellite is unguided.'),
('f428ddaa-4f41-5538-9ebf-f4f2867d5962', '140520db-e098-5287-9a31-f5b5ce2eaca0', 'Correct: Baseband sends the digital signal directly as-is.

Why other options are incorrect: Option A: That is broadband. | Option C: Analog can be baseband too but the definition here refers to unmodulated. | Option D: Baseband works over copper as well.'),
('b3beb17f-8e40-59f6-bb3d-197908f8945e', '8eb96777-3fc9-5263-9609-a4365eec511c', 'Correct: Noise is unwanted energy added to the signal, degrading it.

Why other options are incorrect: Option A: The signal is the intended waveform. | Option C: Payload is data. | Option D: Header is control data.'),
('18e37e3b-de4d-5177-b5eb-b6e38f3be11d', '1072ea90-08c1-59d5-bfb7-b2818f6fc08d', 'Correct: Decibels express relative power or amplitude as a logarithm.

Why other options are incorrect: Option A: Bit rate is bps. | Option B: Frequency is hertz. | Option D: Length is metres.'),
('feeb5b21-b9d8-598a-91e7-d01949b0b37e', '923a99de-6bd0-5059-93c5-ba20d1bb7d38', 'Correct: Modulation varies a carrier (amplitude/frequency/phase) to carry data.

Why other options are incorrect: Option B: Error handling is separate. | Option C: Redundancy handling is error coding. | Option D: Compression is unrelated.'),
('9fec5be6-eee9-5acf-bd13-ea82fc97166f', '169f01a3-5121-59c5-8f11-b353314fef67', 'Correct: Nyquist: 2 × B × log2(L) = 2 × 3000 × 1 = 6000 bps.

Why other options are incorrect: Option A: Halves the bandwidth incorrectly. | Option B: Omits the factor of 2. | Option D: Treats 2 levels as 2 bits per element.'),
('1aa09e5f-e5ac-5d06-9538-6a134c84b6cc', 'b6b33e3f-d11e-538a-840d-26f3af72066a', 'Correct: 2 × 4000 × log2(4) = 2 × 4000 × 2 = 16000 bps.

Why other options are incorrect: Option A: Ignores levels (log2(4)=1 incorrectly). | Option C: Treats 4 levels as 4 bits. | Option D: Uses bandwidth directly.'),
('212b6671-4512-53f4-99f7-e9184b571228', '5d251bc0-0ae7-5405-ad9c-2c19805e77b1', 'Correct: C = 3000 × log2(256) = 3000 × 8 = 24000 bps.

Why other options are incorrect: Option B: Adds an extra factor of 2. | Option C: Multiplies by SNR instead of log. | Option D: Reports log2(256) alone.'),
('cd7516bf-4204-508f-9635-72357b1c61d9', '4139dc7c-bb83-56a1-b587-3f162fc637e8', 'Correct: 30 dB → SNR = 1000. C = 1e6 × log2(1001) ≈ 9.97 Mbps.

Why other options are incorrect: Option A: Uses 30 as SNR ratio. | Option B: Multiplies bandwidth by dB value. | Option D: Multiplies bandwidth by SNR.'),
('a2a528da-a8cf-5f71-971b-a17d14ed5834', '00d61318-9220-5a0c-b149-aa3bbfdcba63', 'Correct: 1,000,000 / 2,000,000 = 0.5 s.

Why other options are incorrect: Option B: Inverts the formula. | Option C: Mistakes bits for bytes. | Option D: Unit slip by factor of 1000.'),
('f9727f09-9b3b-5306-91bf-57e9315b9f6a', 'c24186a2-c155-5cde-84ee-e5742d4f8eb9', 'Correct: 2×10⁶ m / 2×10⁸ m/s = 0.01 s = 10 ms.

Why other options are incorrect: Option A: Off by 1000 due to units. | Option B: Uses 3×10⁸ m/s instead. | Option C: That would be round-trip.'),
('1ecc01b2-2838-565c-98bf-f835273d3df8', '4523f769-a300-524c-ace6-f92302ec66ff', 'Correct: 1000 baud × log2(4) = 1000 × 2 = 2000 bps.

Why other options are incorrect: Option A: Divides the wrong way. | Option B: Assumes 1 bit/element. | Option D: Multiplies by level count, not bits/element.'),
('81c8c365-ded9-502a-9123-ab7334ebbc92', '35584b17-f7c4-510b-bb44-2460ab64ee57', 'Correct: TDM gives each source a slot per frame, so the link must carry the sum: 4 Kbps.

Why other options are incorrect: Option A: Squares the count. | Option C: Only handles two sources. | Option D: Only one source.'),
('be08743f-7f51-5631-967b-815668048827', '73dc6304-159a-595a-9747-cc90316bff92', 'Correct: A mid-bit transition is always present, so the receiver can derive the clock.

Why other options are incorrect: Option A: Two levels are used. | Option B: Manchester needs about twice NRZ''s bandwidth. | Option D: No extra wire is required.'),
('72633852-bc4f-5c3e-b556-5f18741aeb45', '4f627505-f88a-521d-8666-d6faabca488f', 'Correct: Circuit switching reserves a dedicated path for the call.

Why other options are incorrect: Option A: Datagram packets have variable delay. | Option C: Message switching adds large variable delay. | Option D: Frame forwarding has no reservation.'),
('5e6e4a99-3e3b-5545-bab0-564ab1811766', '63dc0485-2253-5fcc-8368-908fb2821854', 'Correct: 5 × 100 + 4 × 10 = 540 kHz.

Why other options are incorrect: Option A: Ignores guard bands. | Option B: One guard band only. | Option D: Adds 5 guard bands unnecessarily.'),
('a4000477-f12c-5af4-8d72-062c89bfe0de', '897c4d9c-66c8-5316-a93c-ed7be9f3709a', 'Correct: 64000 = 2 × 8000 × log2(L) → log2(L) = 4 → L = 16.

Why other options are incorrect: Option A: Gives only 4 bits/Hz per formula. | Option B: Gives 3 bits/element (48 kbps). | Option D: Forgets the factor of 2.'),
('52128292-ac86-55f4-bd08-60ab667815c8', '5ff23eca-6c61-5d9a-b63a-31626db3e8c2', 'Correct: 20000 = 4000 × log2(1+SNR) → log2 = 5 → SNR = 31 → 10log10(31) ≈ 14.9 dB.

Why other options are incorrect: Option A: Applies 10log10 to 5, not to 31. | Option C: Uses 20log10 instead of 10log10. | Option D: Reports SNR ratio, not dB.'),
('84517feb-b372-5e7f-bfba-a8ab598dc716', 'e6a14baa-9d96-5efd-a4ce-8766efe22689', 'Correct: 2 ms per link × 3 links = 6 ms.

Why other options are incorrect: Option A: One link only. | Option C: Counts four transmissions. | Option D: Treats 12,000 as bytes.'),
('09c7180b-78f7-55c4-b100-42f4d0b699ee', 'ac132914-df55-5c57-959a-146f2fa5fee8', 'Correct: 0 dB → SNR = 1. C = 1e6 × log2(2) = 1 Mbps.

Why other options are incorrect: Option A: SNR=1, not 0. | Option B: Would need SNR ≈ −3.9 dB. | Option D: Would need SNR = 3.'),
('24ce6380-163e-5d85-a3fb-02bb09a47018', '8cd3af70-d124-5dd0-b529-f2ac53056ce3', 'Correct: 8000 samples/s × 8 bits = 64000 bps.

Why other options are incorrect: Option A: Uses 1 kHz incorrectly. | Option B: Samples at 4 kHz instead of 8 kHz. | Option D: Multiplies by 8 twice.'),
('712dad46-0580-50cb-9f48-136ee30d128a', 'f94968b8-d391-5db2-a2a8-6ecade43bdde', 'Correct: HTTP''s well-known port is 80.

Why other options are incorrect: Option A: 25 is SMTP. | Option C: 443 is HTTPS. | Option D: 21 is FTP control.'),
('0df2fa82-d822-5ce0-9849-5f9e109f8a9f', '7b7a8428-e10a-5464-8e82-38403e7c263e', 'Correct: DNS maps names to addresses.

Why other options are incorrect: Option A: DHCP assigns IPs. | Option C: SMTP delivers mail. | Option D: TLS encrypts.'),
('0ba003e5-9b0d-52c9-ac24-4f15c7cbc350', '608323ee-0a5d-5ff9-998c-05bec7227112', 'Correct: SMTP is the push protocol for submitting and relaying mail.

Why other options are incorrect: Option A: FTP is file transfer. | Option C: IMAP reads mail. | Option D: POP3 retrieves mail.'),
('6ef112be-def3-59f1-a5dd-c6203d59ec80', '6e560e9d-17d4-57e2-9168-b051c23a5af1', 'Correct: 404 means the server cannot find the resource.

Why other options are incorrect: Option B: That is 500. | Option C: Success is 200. | Option D: That is 401 or 403.'),
('11608c03-f208-5e31-89ca-1bf6e8baba9e', '8427638e-d56a-51b4-971e-65a854175522', 'Correct: GET is safe and read-only.

Why other options are incorrect: Option A: PUT replaces a resource. | Option B: POST submits data. | Option D: DELETE removes.'),
('e61b0d4a-62c2-5c91-af89-317504bc373f', '39ce6a25-964c-5c5d-ac67-899241a8eb69', 'Correct: SSH encrypts the login session.

Why other options are incorrect: Option A: SNMP is device management. | Option C: FTP is file transfer. | Option D: HTTP is web.'),
('29a3ea56-065a-53ce-963f-cdce60041d5a', '5d224d75-5806-5727-8c87-a756580367ea', 'Correct: Servers listen and respond to client requests.

Why other options are incorrect: Option B: Clients initiate. | Option C: Servers hold resources centrally. | Option D: P2P is peer sharing.'),
('2b0b4b48-58de-5250-8038-3a826603f08c', '85bca41c-007b-5c2e-91ba-286fa8aed060', 'Correct: DHCP leases the configuration.

Why other options are incorrect: Option A: ICMP is diagnostics. | Option B: DNS resolves names. | Option C: ARP maps IP to MAC.'),
('688fa39d-eca9-5cf2-8b30-89c95ef377c5', 'c07d9ec1-4f9b-5b4d-8ed0-ed202b456f27', 'Correct: URL = Uniform Resource Locator.

Why other options are incorrect: Option A: Not a standard term. | Option C: Not a standard term. | Option D: Not a standard term.'),
('73ff1a49-489a-58d4-aeb4-14669bd70c4d', '4b6a74b1-6a9d-5a31-a30e-0f694a4f1563', 'Correct: IMAP manages mailboxes on the server.

Why other options are incorrect: Option B: Telnet is remote terminal. | Option C: TFTP is file transfer. | Option D: SMTP is sending.'),
('c65a6d4c-6380-5f6e-ac9a-648d76cfa6f4', '567b79f7-7b69-5b2c-aea0-a8a12164bfe6', 'Correct: HTTP needs reliable ordered delivery, provided by TCP.

Why other options are incorrect: Option A: ARP resolves link addresses. | Option B: ICMP carries control messages. | Option D: UDP is unreliable.'),
('667067f4-56b2-58eb-985c-3f39383032ab', 'c96c8d61-03ae-53b0-8abc-32d4b5684bbd', 'Correct: FTP''s control connection uses port 21.

Why other options are incorrect: Option A: 22 is SSH. | Option B: 80 is HTTP. | Option D: 25 is SMTP.'),
('82e573e1-145f-5aed-8249-474b6a2e27cc', '2245a519-b09a-5e6f-98a3-b6c6dedca0b2', 'Correct: HTTPS = HTTP over TLS, port 443.

Why other options are incorrect: Option A: FTP. | Option B: SMTP. | Option C: HTTP.'),
('2678bf55-e213-5fbe-a29b-4c52bfaa12f8', '6c811908-403f-51b4-aa61-40838b08211c', 'Correct: 200 = OK.

Why other options are incorrect: Option B: 4xx = client error. | Option C: 3xx = redirect. | Option D: 5xx = server error.'),
('9e019b98-67ac-5d51-8f04-19ee6612c9df', '688f0dd6-63d3-577a-9b22-12e7d8f7e7d5', 'Correct: 500 = Internal Server Error.

Why other options are incorrect: Option A: 200 is success. | Option B: 4xx is client. | Option D: 3xx is redirect.'),
('61b13e69-5a06-50ad-bc53-f97fab8c85d4', 'b2d09e23-9343-5b84-b62c-768aae78107c', 'Correct: 403 = Forbidden (server refuses).

Why other options are incorrect: Option A: 304 is not modified. | Option C: 404 is not found. | Option D: 3xx is redirect.'),
('32fcf883-8244-5d8e-9e4f-2e6b60cb8407', 'b4a196fc-d30f-58ae-bfac-121b064e2a50', 'Correct: A records hold IPv4 addresses.

Why other options are incorrect: Option B: MX records handle mail servers. | Option C: CNAME handles aliases. | Option D: NS handles name servers.'),
('388451cf-aa16-5408-aa4c-9f8fdb8b1ba7', '0be31d41-6886-595d-a8a8-ebe940e5d25a', 'Correct: IMAP and POP3 are retrieval protocols.

Why other options are incorrect: Option A: SMTP sends. | Option C: FTP transfers files. | Option D: HTTP is web.'),
('7017dbd5-b85d-5038-a0e7-3321c7d2370f', '32e72ed8-5631-532d-996e-98f7c8594eb4', 'Correct: Peers both request and provide data.

Why other options are incorrect: Option A: Peers also upload. | Option B: Peers also download. | Option D: P2P is decentralised.'),
('662f4608-c251-567e-90c2-ad1abc89d290', 'ac6a322b-7e15-50e1-a67b-5e1956fc5d48', 'Correct: POP3 is download-oriented; IMAP is server-side and multi-device.

Why other options are incorrect: Option A: Both are retrieval; SMTP sends. | Option B: Both use TCP. | Option C: Both can use TLS.'),
('27b83c79-b2ce-5711-b529-783cc9e15dcd', '846b5480-cadc-5bbd-9346-a477fd36a6fc', 'Correct: 301 Moved Permanently tells clients to update their links.

Why other options are incorrect: Option B: 302 is temporary. | Option C: 304 is not modified. | Option D: 404 is not found.'),
('a5568e9d-3792-50ce-bcbc-3dd3ca9b4d32', 'd7e0ec9a-5413-5037-901f-321da62b712f', 'Correct: Reusing one connection saves RTTs per object.

Why other options are incorrect: Option A: HTTP stays stateless. | Option C: Persistence does not force parallelism. | Option D: Encryption requires TLS.'),
('5d1719f2-9c1f-54be-8ce7-d0f3379691cb', '685d3eab-c808-566f-9093-01a0ef3bae78', 'Correct: MX records list mail exchangers with a preference.

Why other options are incorrect: Option B: CNAME is an alias. | Option C: NS lists name servers. | Option D: A maps to IPv4.'),
('055ecb95-3e55-5e57-acf7-58c69e16b904', 'e5eff5c8-5fa3-50cd-8df5-550c9dc71137', 'Correct: The resolver follows referrals recursively.

Why other options are incorrect: Option B: Roots only refer to TLDs. | Option C: That is iterative. | Option D: Authoritative servers only answer.'),
('0b626cf0-3c22-5ebc-a635-a497d170a874', '5cae7a2b-788f-50f1-ab95-de49cb0dfecd', 'Correct: Each request is treated independently.

Why other options are incorrect: Option A: Persistent connections contradict this. | Option B: Stateless is about memory, not data. | Option C: Many requests allowed.'),
('f4e18e13-0622-52de-9ab3-b199b3230d8e', '9b1892eb-0884-5543-af26-db22dbad5fdc', 'Correct: Cookies carry identifiers used to recognise the client.

Why other options are incorrect: Option A: Compression uses encodings. | Option C: Cookies do not affect TCP. | Option D: DNS is separate.'),
('048e9316-94fa-5660-8fe2-e8256c812a83', '9799dab8-4f8d-58d9-8469-cf46f3366c27', 'Correct: Each new peer both consumes and contributes bandwidth.

Why other options are incorrect: Option A: Distribution time stays low as the swarm grows. | Option B: That is client-server. | Option D: P2P is widely used for large files.'),
('e1b7ff6f-fb47-5be7-a34a-3964d37effbd', 'a31a391b-6589-5aed-8842-86e99833af23', 'Correct: Ordinary queries are small and use UDP port 53.

Why other options are incorrect: Option A: POP3. | Option B: HTTP. | Option D: DHCP.'),
('542ef75a-e6a8-548b-8fd1-ae538580a0eb', '23f3940d-28cb-587c-a83c-063f1a3380c6', 'Correct: The server tells the client to reuse the cached copy.

Why other options are incorrect: Option B: Resource exists. | Option C: Would waste bandwidth. | Option D: URL unchanged.'),
('b3787311-0d47-5684-8f3e-9509e7afbf31', '4d2305e9-fb76-56aa-96e6-308a008f5f94', 'Correct: Pipelining reduces round trips by overlapping requests.

Why other options are incorrect: Option A: Encryption is separate. | Option C: TCP handshake is still needed. | Option D: DNS is separate.'),
('2e7a2cf0-9789-594a-9a78-dbdef94a15ef', '3068bc07-2ae2-555c-a53e-c068dcd32c6b', 'Correct: Each object costs 2 RTTs; 5 × 2 × 100 = 1000 ms.

Why other options are incorrect: Option A: Persistent + pipelining (~3 RTTs). | Option B: Persistent without pipelining (1 + 5 RTTs). | Option D: Counts 1 RTT per object.'),
('aeb1619c-bec4-5ee6-a601-b2cc7b5b64b2', '32008e00-108b-59ce-bfe5-202340771524', 'Correct: N·F/us = 5000 s but F/dmin = 7500 s; the slowest client sets the time.

Why other options are incorrect: Option A: Adds terms instead of taking max. | Option B: Uses a 20 Mbps figure. | Option C: Server-only.'),
('19f0cb2f-21e4-5764-b802-9805abc16e5d', 'd0de852e-8184-5082-9a5d-c56b5256e12a', 'Correct: It asks root, .com TLD, then example.com authoritative servers.

Why other options are incorrect: Option A: Skips a level. | Option C: Counts the client''s query too. | Option D: One is recursive to a single server.'),
('3a82a50a-0995-57c7-843e-c05f6b125f6b', 'eebd8bdd-2e2e-5334-8421-e7f055592c3e', 'Correct: Greeting, sender, recipient, body, end.

Why other options are incorrect: Option B: Recipients before sender and QUIT before DATA is wrong. | Option C: DATA must come last (except QUIT). | Option D: Greeting must be first.'),
('52f9b1be-0f69-5e98-862b-799564bec48f', '632be59a-f5e4-574f-a65f-91db551c18df', 'Correct: A lost segment stalls delivery for every multiplexed stream.

Why other options are incorrect: Option A: That was an HTTP/1.1 workaround. | Option B: HTTP/2 allows multiplexing. | Option D: HTTP-level HOL is solved in HTTP/2.'),
('276765b4-8cd6-54a8-a8b3-91664228bf91', '80361552-61cc-58c5-876d-c3b7af980d71', 'Correct: Star = all nodes to a central device.

Why other options are incorrect: Option B: Mesh = links between many nodes. | Option C: Ring = a loop. | Option D: Bus = shared backbone.'),
('feb89cce-4194-5784-9bc8-16d24614a65d', '115acd99-cf70-59f4-b383-558618afd594', 'Correct: LAN covers a small geographic area.

Why other options are incorrect: Option A: PAN is personal. | Option C: MAN is city-scale. | Option D: WAN spans countries.'),
('10768dbf-dfe1-561d-90ac-25d79d797d3b', '38f6604f-d382-5803-af25-f5314419c92b', 'Correct: Routers make forwarding decisions from IP addresses.

Why other options are incorrect: Option B: Hubs repeat at Layer 1. | Option C: Repeaters extend distance. | Option D: Modems convert signals.'),
('e9e921e1-6540-5f42-a0cf-9a48b022f675', '48703e79-7545-5c63-b2fa-c0e6b7eb7285', 'Correct: OSI has seven layers.

Why other options are incorrect: Option A: TCP/IP has four. | Option B: Hybrid model has five. | Option C: No standard model has six.'),
('75cd3de3-98ed-5b5c-a784-d06984b5af40', '6cd4d316-86a4-5be5-996a-632edbde8dba', 'Correct: A hub has no intelligence; it floods.

Why other options are incorrect: Option A: Hubs do not store. | Option B: That is a switch. | Option C: That is a router.'),
('086bde21-c7c0-5cf0-9d26-2b2665004c27', '5ba23343-b818-570a-a335-bf17b7be26f9', 'Correct: The backbone is a single point of failure.

Why other options are incorrect: Option A: That is a star. | Option B: All devices on the segment are affected. | Option C: A bus has no alternate path.'),
('179569be-f0cb-5f51-8b1d-ed88493879f1', '75d61dc4-0d4d-52f4-9de1-acc477eaa582', 'Correct: Transport (TCP/UDP) delivers between applications using ports.

Why other options are incorrect: Option A: Internet handles addressing and routing. | Option C: Network access handles link delivery. | Option D: Application provides user services.'),
('a07be7ff-4dd9-5873-9e35-1457784af7ee', 'd31cc21c-931e-57cb-8c45-08b6eb3fb7b1', 'Correct: Each layer wraps the data from above with its own control information.

Why other options are incorrect: Option B: That is decapsulation. | Option C: Encapsulation is about headers, not encryption. | Option D: Compression is separate.'),
('cc871fc9-70e7-500c-89db-c265c2183215', '4c77c821-63cb-5adc-8a9b-27f7917fd35b', 'Correct: PAN covers devices within a few metres.

Why other options are incorrect: Option A: LAN is building-scale. | Option C: MAN is city-scale. | Option D: WAN is global.'),
('59ca996a-2918-5cc3-932f-ae1de38b06b5', '9c233325-b9b1-503d-970b-866f769f39fb', 'Correct: Ring = closed loop of point-to-point links.

Why other options are incorrect: Option B: That is bus. | Option C: That is full mesh. | Option D: That is star.'),
('c5307c76-c1f2-5216-b96f-0b0863291de9', '22ccdc05-fcaa-5ea3-8aea-0e4d3ae73eb3', 'Correct: n(n−1)/2 = 5×4/2 = 10.

Why other options are incorrect: Option B: n(n−1) counts each link twice. | Option C: n². | Option D: Just the device count.'),
('84b36e20-4ac4-5f36-8416-d3be1e3fbb9b', '37983d29-a457-5c58-b051-1711b3938985', 'Correct: Switches learn MAC addresses and forward frames only where needed.

Why other options are incorrect: Option A: That is DNS. | Option C: That is routing. | Option D: That is a modem.'),
('29f1e211-fbb5-5da8-b211-52d4cc4779eb', 'f5e197f0-dc56-5c8a-8106-81411087e600', 'Correct: A web browser is a client; a web server serves requests.

Why other options are incorrect: Option B: Bluetooth PAN is peer-to-peer. | Option C: Torrents are P2P. | Option D: Mesh chat is P2P.'),
('2d53d29a-0e23-56c3-a745-b2dde26d737d', '37fa1d3c-174a-54bd-8858-94519ab9cc13', 'Correct: Unicast = one-to-one.

Why other options are incorrect: Option A: That is broadcast. | Option C: That is multicast. | Option D: Encryption is separate.'),
('ef48c520-64e2-5f98-bde5-a07161316f11', '8be7ca59-139e-5460-8103-3943fb2118be', 'Correct: WANs cover cities, countries or continents.

Why other options are incorrect: Option A: WANs also use wired links. | Option C: LANs can use routers. | Option D: LANs commonly connect to the internet.'),
('7517ad95-ec6e-5c07-a9a5-0b0a72f56f56', 'aa402c4e-932a-55c9-bcac-897cda26deb6', 'Correct: The edge is hosts plus their access links.

Why other options are incorrect: Option B: Routers are in the core. | Option C: Core is separate. | Option D: Data centres may be edge or core.'),
('99d94b6a-8e2f-51c0-adb9-8c9058dadd0a', '37f297c8-0d57-5f41-b0c5-f33bb81c2b11', 'Correct: Layered protocols each handle their part of the exchange.

Why other options are incorrect: Option A: A single protocol is one layer. | Option C: Stacks are software. | Option D: Cabling is separate.'),
('401e9ce4-e64e-5d3d-8626-ed548308afa6', 'cf72f63a-4002-5179-b651-241b12911e78', 'Correct: Physical layer moves bits across the medium.

Why other options are incorrect: Option A: End-to-end error control is transport. | Option C: Routing is network layer. | Option D: DNS is application.'),
('21085beb-3567-5fe2-bd85-c37ade6d613a', 'a67323d8-ead1-58f5-80d7-3024665f23d0', 'Correct: Network layer uses IP for addressing and routing.

Why other options are incorrect: Option A: Session manages dialogues. | Option C: Data link uses MAC for local delivery. | Option D: Transport is process-to-process.'),
('9d505034-6345-5787-ad45-3b492435fa89', '7580b79e-8697-5bb3-abc8-0fe1fa6b4b28', 'Correct: Per-port forwarding isolates collision domains.

Why other options are incorrect: Option A: Switches do not throttle. | Option B: Switches learn MACs. | Option C: Broadcast flooding is hub behaviour.'),
('6f14ee26-3106-5501-90cd-0f2c87f69a0b', 'fb55e037-9cc3-5c1b-a15e-f3b996db1a13', 'Correct: n(n−1)/2 = 8×7/2 = 28.

Why other options are incorrect: Option B: n(n−1) double counts. | Option C: 2n. | Option D: n².'),
('b02242ca-60b3-5cfd-96f9-439f7dd6bcc7', 'e51171ca-1d1e-52ec-a88c-e9595340136a', 'Correct: Statistical multiplexing uses the link only when packets exist.

Why other options are incorrect: Option A: Packets need headers. | Option B: Delay varies and order is not guaranteed. | Option D: Dedicated paths are circuit switching.'),
('b91fe342-a948-5fd7-a42a-c63caefc23ec', '634f0727-bd31-559a-92a9-72ab5275c2e5', 'Correct: Nodal delay = processing + queueing + transmission + propagation.

Why other options are incorrect: Option A: These relate to signals. | Option B: These are transport events. | Option C: Not the standard delay components.'),
('d1074315-93fc-58e2-989b-64d9946ed7a8', '7fa93202-333f-57e9-8c86-c29fa25297de', 'Correct: Network layer PDU = packet (datagram).

Why other options are incorrect: Option A: Frame is data link. | Option B: Segment is transport. | Option D: Bit is physical.')
ON CONFLICT (question_id) DO UPDATE SET
  correct_option_id = EXCLUDED.correct_option_id,
  curated_explanation = EXCLUDED.curated_explanation;

INSERT INTO question_answer_keys (question_id, correct_option_id, curated_explanation)
VALUES
('d9161d54-4216-5af2-87dd-40a899894d48', '3045c247-60d4-515e-945e-9d00a614a3a1', 'Correct: The central hub or switch is a single point of failure.

Why other options are incorrect: Option A: That is full mesh. | Option B: A star supports many nodes. | Option D: A cable break isolates only that node.'),
('87f7aa7e-623a-5fb5-8a73-26a986d06bae', 'c6a3d1b7-39d2-5814-9264-c3d296a55bef', 'Correct: Each router interface is its own broadcast domain.

Why other options are incorrect: Option B: Routers have no such behaviour. | Option C: Flooding is a switch behaviour. | Option D: Routers do not do this by default.'),
('286f736f-88b1-5b80-a7f4-2b7ab152dadb', 'f723d01b-4fc6-579d-bf93-65beed8a584a', 'Correct: The slowest link is the bottleneck.

Why other options are incorrect: Option A: Sums link rates. | Option C: Averages; the bottleneck limits. | Option D: Fastest link, not the limit.'),
('fe0a45a4-9270-55d7-90a0-7389ccce441e', '0431a4f7-dc8b-5bf2-8e2e-e627516ab4d5', 'Correct: TCP/IP application covers all three OSI upper layers.

Why other options are incorrect: Option A: TCP/IP has no session layer. | Option B: OSI keeps them separate. | Option C: TCP/IP has four vs OSI''s seven.'),
('7d054226-93be-54eb-a7eb-20a2e125949d', '2d903caf-d081-5b07-b59a-36cfab5c0c09', 'Correct: 12000 × 500 / 10,000,000 = 0.6.

Why other options are incorrect: Option B: Off by factor of ten. | Option C: Doubles packet size. | Option D: Treats packet as 1500 bits.'),
('6fb7c748-7cf1-505b-84a0-6cc6c76a4c5a', '50b0147d-3793-56b9-a3cc-d504150d003f', 'Correct: 2 transmissions (16 ms) + 2 propagations (10 ms) = 26 ms.

Why other options are incorrect: Option A: Counts one propagation. | Option C: Counts one transmission. | Option D: Counts one of each.'),
('166b70f7-07bc-5fbd-9ad9-185e82f59272', 'aade4c4a-fdbe-5092-92a4-f4ad9f2c1e6d', 'Correct: (N + L − 1) × 8 ms = (3+2−1) × 8 = 32 ms.

Why other options are incorrect: Option A: Uses N + L. | Option B: First link only. | Option D: No splitting (24 ms × 2 links).'),
('8f400b34-853d-54c6-af59-89144d96f136', 'e196324b-741f-5950-8459-1257a8718a72', 'Correct: C(3,2) × 0.1² × 0.9 = 3 × 0.01 × 0.9 = 0.027.

Why other options are incorrect: Option A: P(exactly 1 active). | Option B: Omits C(3,2) = 3. | Option D: P(all three active).'),
('e99261e2-2122-57d3-9db2-b8d5d443b5a7', 'c0d2ed95-aab6-580e-963c-fb8a29ed9bf0', 'Correct: 1000 + 20 + 20 + 18 = 1058.

Why other options are incorrect: Option A: Adds only one header. | Option C: Missing Ethernet. | Option D: Missing IP header.'),
('afde35c8-17d5-5c80-8ac5-f8ece2e99562', '8bda359b-c67d-5fe5-9488-5f4b09376033', 'Correct: 100e6 × 0.04 = 4e6 bits = 500,000 bytes.

Why other options are incorrect: Option B: Off by 10. | Option C: Half BDP. | Option D: Forgets bits to bytes.'),
('c37251a5-d320-593e-aaef-56bd15ef8811', '33ee806b-4f91-5c61-9a3c-9c566888897f', 'Correct: Mesh 15 − star 6 = 9.

Why other options are incorrect: Option B: Star links only. | Option C: Mesh miscount. | Option D: Mesh links only.'),
('14519d31-ec1d-5c6c-b815-77f146699d35', 'ea8761e2-0f96-5d64-95ef-681b4a882c80', 'Correct: Cloud = on-demand self-service over the internet.

Why other options are incorrect: Option B: That is on-premises. | Option C: Browsers are clients. | Option D: Cabling is physical.'),
('9ee87b31-5e6f-5c96-913f-9e0e092031fd', '3de4d0ac-174b-5781-864b-e8450602dcfd', 'Correct: IaaS = compute, storage, network.

Why other options are incorrect: Option B: That is SaaS. | Option C: That is PaaS. | Option D: That is a registrar service.'),
('7d4cab67-cc51-57b3-896a-4f58f4e878ed', '544021f1-2fc2-5d65-8db7-b58a28d55665', 'Correct: PaaS supplies runtimes and services for app deployment.

Why other options are incorrect: Option A: VMs are IaaS. | Option C: End-user software is SaaS. | Option D: Hardware is on-premises.'),
('a71d5f7a-2d81-57ff-94df-9fdfbe68f945', 'a7526540-1e37-5645-8816-2fce1de1f8cb', 'Correct: SaaS delivers finished applications to end users.

Why other options are incorrect: Option A: That is IaaS. | Option B: That is PaaS. | Option D: Cabling is physical.'),
('98a8b9d0-4cdf-5c9e-9398-40d1bd934f85', 'ee2ccc25-b14a-5da2-92c8-93d4f59471b9', 'Correct: Public cloud resources are offered by a provider to multiple tenants.

Why other options are incorrect: Option B: That is private. | Option C: That is hybrid. | Option D: That is on-premises.'),
('edac141e-c3ef-5d8b-abd5-29ca46580ef0', '83a2a7f7-b437-5300-b05f-e7485706b145', 'Correct: Private = single-tenant.

Why other options are incorrect: Option A: That is public. | Option C: That is hybrid. | Option D: Encryption does not make it private.'),
('9c6f19ca-9955-51fe-8cd3-8216cf613dc4', 'b4446ea6-52a4-5b51-b24e-af5507d392c3', 'Correct: Hybrid = mixed public + private.

Why other options are incorrect: Option A: That is single-cloud. | Option B: That is private. | Option D: P2P is separate.'),
('bef4276f-7aa2-5029-9487-bbead2ecd423', 'c8235c67-4b28-5223-8b98-a2d52ddb24e4', 'Correct: A hypervisor runs multiple guest systems on shared hardware.

Why other options are incorrect: Option B: CPUs are still needed. | Option C: Networks are separate. | Option D: Security matters.'),
('8ef5796f-5ddc-5d6f-80a0-9677ab1cbdc3', '2b78603f-27ac-547c-b56d-bb62a2020773', 'Correct: Elasticity = rapid scaling in and out.

Why other options are incorrect: Option A: Cables do not stretch. | Option C: Encryption is security. | Option D: Freezing is not elasticity.'),
('b1a9dc87-54aa-572f-9e75-d7f7385a1040', '2bb24d45-fa85-5bd0-a029-e65f288fe864', 'Correct: Billing follows metered usage.

Why other options are incorrect: Option A: That is fixed pricing. | Option C: Downtime credit is separate. | Option D: Headcount is unrelated.'),
('0f1144be-61b2-52bc-aa51-0d9976ca5d2b', 'c17bd55c-a50d-51ac-aea2-77cd61e6c761', 'Correct: AWS is a leading public cloud provider.

Why other options are incorrect: Option B: Programming languages are separate. | Option C: SQL is a DB standard. | Option D: Cables are physical.'),
('86694d54-4699-59e0-975d-7e82df0a728b', '26f35e62-022e-5299-ac99-ea604a12e4b4', 'Correct: Azure is Microsoft''s cloud platform.

Why other options are incorrect: Option A: Browsers are separate. | Option C: Cabling is unrelated. | Option D: Phones use other OSes.'),
('bfddc2fc-223f-5d8b-bb14-a3c6eae8d59c', '6747669d-6a38-55be-b77c-f210faff1d67', 'Correct: GCP is Google''s public cloud.

Why other options are incorrect: Option A: Search is unrelated. | Option C: Compression is separate. | Option D: Backup is one feature.'),
('5d282750-b77f-5c70-acb7-83b65041216f', '4f4e2ebe-d004-5674-aaf6-27742022132a', 'Correct: Multi-tenancy pools resources across tenants with logical isolation.

Why other options are incorrect: Option B: That is single-tenant. | Option C: Tenants exist. | Option D: Data retention is separate.'),
('662c81cc-4790-53f5-a713-204ee74c4421', 'f9a6066d-3062-5a2e-8751-4f7f1b6839e0', 'Correct: Auto-scaling adjusts capacity to demand.

Why other options are incorrect: Option A: Backups are separate. | Option C: Disk reformatting is destructive. | Option D: Encryption is separate.'),
('b83050ac-d672-522c-b295-ad1594916a0b', '0b0271e1-418b-5dff-96c3-e25d5c6880de', 'Correct: Object stores keep files as objects with metadata.

Why other options are incorrect: Option B: CPU work uses compute. | Option C: DNS is separate. | Option D: Networks remain.'),
('992257fb-1c00-5bb5-a0b7-cc870802981a', 'de2135fe-15a3-55fc-8ad5-dc8a8e612a8b', 'Correct: Servers exist but are managed by the provider.

Why other options are incorrect: Option A: Servers are hidden, not absent. | Option C: User does not provision. | Option D: Static only is not the definition.'),
('d5e9525e-e76b-5600-b9fd-a9e66a67de26', '933a1361-ef40-52c6-aa16-56bb5689c28d', 'Correct: Edge caching reduces latency.

Why other options are incorrect: Option A: Origin only would defeat the CDN. | Option C: Printers are unrelated. | Option D: On-premises is the origin.'),
('ea74c969-edce-5428-b168-528912a9f693', 'd3568747-634e-5ed2-9759-164005cf3d2d', 'Correct: Load balancers spread requests across backends.

Why other options are incorrect: Option B: Backups are separate. | Option C: TLS is separate. | Option D: Compilers are unrelated.'),
('567b88b2-f1d0-52aa-95c2-3fd2fecb136c', '2aef7eee-7b9e-512e-b75e-e3703e1289a8', 'Correct: PaaS abstracts the platform; the team only deploys code.

Why other options are incorrect: Option A: IaaS exposes servers and OS. | Option C: On-prem needs full management. | Option D: Colocation supplies space and power only.'),
('cf33e0f0-14c7-5d37-ad30-18308c1ee8ed', '56702f14-461d-59be-893b-053ad856403c', 'Correct: Scale-up enlarges the existing host.

Why other options are incorrect: Option A: That is horizontal (scale-out). | Option C: Refactoring is separate. | Option D: Deletion is not scaling.'),
('2ad7cf70-6ca5-5475-8d71-c721245ada46', '57bc8552-403a-55ac-ad31-0dec12aae6ce', 'Correct: Containers share the host OS kernel.

Why other options are incorrect: Option A: VMs run guest OSes. | Option C: Containers do not need per-instance hypervisors. | Option D: Containers can be networked.'),
('af364d54-cafa-5514-9b41-caf0b44260f5', 'dd150456-f4b6-52b1-8bec-93a591b5b7fe', 'Correct: AZs are independent failure domains within a region.

Why other options are incorrect: Option A: A rack is too granular. | Option C: Languages are separate. | Option D: Monitoring is separate.'),
('25748034-d596-55c8-ad4e-7ef56439a760', '170dc984-2f34-5bd1-8e80-649ac51721ba', 'Correct: Proprietary APIs make migration costly.

Why other options are incorrect: Option A: Lock-in often increases cost. | Option C: Encryption is separate. | Option D: Not a security concept.'),
('c9f10ba0-b98c-5af7-b439-41f2e91248a8', '70c67013-adb2-5e0c-b267-2bd69fc60c2f', 'Correct: SLAs define commitments like uptime and support.

Why other options are incorrect: Option A: Not related to SLA. | Option C: May be in a contract but not the SLA. | Option D: Headcount is unrelated.'),
('b43a6e4a-1000-5f16-b47e-f1ac159a49fe', 'c812d590-5e51-5ef6-8430-8dbb57c78b84', 'Correct: Without session state on the server, requests can land on any instance.

Why other options are incorrect: Option A: State on disk creates stickiness. | Option C: Stateful LB adds complexity. | Option D: Session handling is via tokens.'),
('1ed9b779-a444-5c9e-9909-9a46c23cdd34', '6727554b-362d-5b09-9e26-30c62c0168cb', 'Correct: Lift-and-shift rehosts without redesign.

Why other options are incorrect: Option A: That is re-architecting. | Option C: Building new is greenfield. | Option D: Deletion is destructive.'),
('911ebd9b-a911-5e48-8e06-2bc87782de34', '95574653-67c3-51f2-9a20-2f565a52b807', 'Correct: Reserved commits earn discounts; on-demand pays a premium for flexibility.

Why other options are incorrect: Option A: Reserved is cheaper for steady load. | Option C: They differ. | Option D: On-demand still bills.'),
('793a27de-026c-5ea1-8c85-b7775870922e', '84999051-c227-5b77-bcdf-44ce52afcb1f', 'Correct: Block storage behaves like a disk; object storage manages whole objects.

Why other options are incorrect: Option B: Object stores hold data + metadata. | Option C: Volumes are writable. | Option D: Block devices can be networked.'),
('80c033d2-ddf3-5c0e-95b8-e826c3ad1f37', '25f527ea-1030-54b9-86d7-ad2ae5a59261', 'Correct: Spot uses spare capacity at deep discounts, accepting interruptions.

Why other options are incorrect: Option A: On-demand is pricier. | Option B: Reserved is for steady 24/7 workloads. | Option D: Dedicated hosts are for compliance.'),
('8f46eabe-bdf7-54b5-8b6a-0f705bec4d3f', '7dda1493-e508-55e8-96dc-3870e4d08e29', 'Correct: During a partition, the system chooses consistency or availability.

Why other options are incorrect: Option B: Durability is not in CAP. | Option C: Latency/throughput are not CAP guarantees. | Option D: Security is separate.'),
('024c2a8b-35cb-59de-a65b-29dc315558f0', '69ebab7a-ff03-5f26-9f63-4c77a52be65c', 'Correct: More services → more network calls and tracing complexity.

Why other options are incorrect: Option B: Deploys can become smaller. | Option C: Monoculture may persist. | Option D: Testing becomes harder, not easier.'),
('d787e789-aed2-56b2-8d13-7c7051e5ddf8', '65b9137d-ac51-569d-8ba1-9e38cc534d6d', 'Correct: Kubernetes schedules and manages containers.

Why other options are incorrect: Option A: Compilation is separate. | Option C: DB design is separate. | Option D: DNS is separate.'),
('49c806ab-6517-56e2-aca5-ba175fbf03ff', '771e4396-90db-598b-af48-2b365a374449', 'Correct: Idle functions must be loaded before first use, adding latency.

Why other options are incorrect: Option A: Functions are reused, not powered off. | Option C: Not a hardware failure. | Option D: Functions persist.'),
('06f1c6e9-d9ab-534a-88c7-ef1403f939ee', 'c13947db-19f1-5257-ac8f-75d75fa9ea03', 'Correct: Data residency restricts where data may be stored by jurisdiction.

Why other options are incorrect: Option A: On-prem is not required. | Option C: Encryption is separate. | Option D: Cloud can be used with the right region.'),
('27a14f42-fe2c-5dea-91a3-1a664a8e08ec', 'a71e3871-f2a7-5eb9-ad5c-bd63327b2b54', 'Correct: The network layer (IP) handles logical addressing and routing.

Why other options are incorrect: Option A: Bit transmission is physical layer. | Option C: Process delivery is transport. | Option D: Encryption is separate.'),
('a44f4037-7ab0-52b0-9fe1-5ac417e7ae64', 'cef4744e-40ec-57d9-a02a-3e5b6dcedf1a', 'Correct: IPv4 uses 32 bits.

Why other options are incorrect: Option A: 16 bits is too small. | Option C: 64 bits is not IPv4. | Option D: 128 bits is IPv6.'),
('60d9fe09-afe5-5699-ae31-b3f730089f32', 'cfa9adec-ed5a-5eda-8c56-db9e78c4a964', 'Correct: IPv6 uses 128 bits.

Why other options are incorrect: Option A: 32 is IPv4. | Option B: 64 is half of IPv6. | Option D: 256 is not standard.'),
('e9d07818-a09b-5632-8a41-d57a13a71c44', 'e3a5ca5a-96a1-58f5-990d-fda161542f63', 'Correct: The mask identifies which bits refer to the network.

Why other options are incorrect: Option A: Encryption is separate. | Option C: Compression is separate. | Option D: MAC is assigned by hardware.'),
('2aaf9528-2038-54b8-8a99-75ed98c68a9a', '08702f49-3cdb-5be0-993c-bb73f2d2af49', 'Correct: The default gateway forwards traffic destined outside the local subnet.

Why other options are incorrect: Option A: DNS resolves names. | Option C: File servers are applications. | Option D: DHCP assigns addresses.'),
('bcafc44c-e1fb-5251-8cf7-52ab4e487f76', 'b24ff3ab-48f9-55fb-95dd-f3694addbd40', 'Correct: ICMP carries control and error messages such as ping and unreachable notifications.

Why other options are incorrect: Option A: SMTP sends email. | Option C: Encryption is separate. | Option D: Routing updates use routing protocols.'),
('f828bdb6-343b-5c94-a8ea-7480f2e13d9c', 'e9435f64-99ba-50c5-983b-f533750a9c2a', 'Correct: Each router decrements TTL, dropping the packet at zero.

Why other options are incorrect: Option A: TTL is not encryption. | Option C: Priority is a separate field. | Option D: Compression is separate.'),
('4d7e5cd6-90a1-5963-82e8-464ad276218e', 'fd1f4288-5047-5ee6-946b-7b5544902bdf', 'Correct: Packets larger than the link MTU must be split.

Why other options are incorrect: Option B: Receivers do not normally request fragmentation. | Option C: Empty packets are not fragmented. | Option D: Missing routes cause drops, not fragmentation.'),
('fe59df1f-497f-5555-9c40-7fb277352b9d', 'a9c16d53-43b8-58c2-8d5b-8dd8d9767118', 'Correct: NAT = Network Address Translation.

Why other options are incorrect: Option B: Not a real term. | Option C: Not a real term. | Option D: Not a real term.'),
('4a75f8df-fd41-5bd8-beb3-6695b88bb147', 'd3c41523-c2a5-5636-9519-4a398a4736d6', 'Correct: Routing tables map destinations to next hops and interfaces.

Why other options are incorrect: Option A: Keys are secrets. | Option C: Passwords are unrelated. | Option D: MACs are L2, not L3 routing.'),
('9c99df31-c496-53a9-8df6-532f97e13df0', 'a536157e-1f59-54a4-a04d-97fee171bb7b', 'Correct: RIP is distance-vector.

Why other options are incorrect: Option A: OSPF is link-state. | Option C: TCP/UDP are transport. | Option D: Ethernet is data link.'),
('43687bc0-54c8-54d1-92d3-634caa4bc2a3', 'ac72e2ba-c241-5c04-9632-a612e9a484e5', 'Correct: OSPF computes shortest paths from a link-state database.

Why other options are incorrect: Option A: RIP is distance-vector. | Option C: SMTP is email. | Option D: OSPF is not an application.'),
('12cb5fa8-2bcc-5e39-b13b-16a4df9a6f55', '0c021f2c-d055-54e5-bc09-5eb055009fe3', 'Correct: BGP is the inter-AS routing protocol of the internet.

Why other options are incorrect: Option A: Intra-AS protocols are OSPF/IS-IS. | Option C: BGP is not encryption. | Option D: MACs are L2.'),
('73a86716-9e56-55a5-b59a-04244b334d84', 'f1ad75ef-6dc0-555e-af62-f6c90ec678c9', 'Correct: 127.0.0.1 loops back to the same host.

Why other options are incorrect: Option A: 0.0.0.0 means ''any address''. | Option C: That is the limited broadcast. | Option D: That is a private address.'),
('e8baa328-6320-5f98-b1be-cacf1c791bc7', '8bef4e59-7532-5806-8767-6000dce6f622', 'Correct: 192.168.0.0/16 is RFC 1918 private space.

Why other options are incorrect: Option A: 8.8.8.8 is a public DNS server. | Option C: 1.1.1.1 is public. | Option D: This is public space.'),
('d7fcc546-22b9-56dd-b12c-810b3bb98a5f', '1ae03cf8-482f-5b6b-baad-1fc153319b46', 'Correct: 255.255.255.255 reaches all hosts on the local network.

Why other options are incorrect: Option A: 0.0.0.0 is unspecified. | Option B: Loopback. | Option D: Multicast.'),
('977986b1-9e25-5083-b618-67b4e8d46c8b', 'd7ca4cbd-1b5f-5d00-9a62-63ab8e745b70', 'Correct: 2⁸ = 256 total, minus network and broadcast = 254 usable.

Why other options are incorrect: Option A: Too few. | Option B: Includes reserved addresses. | Option D: Too many.'),
('44aa249f-2767-5544-a7b3-5b84261c0ab9', '7ff3c609-dc7a-56a6-95b9-8de78cfa1018', 'Correct: Class C = /24 = 8 host bits.

Why other options are incorrect: Option B: Class B was 16 host bits. | Option C: That would be /8. | Option D: /0 is not a class.'),
('f640a11b-79f2-58b4-9c11-2df5de4ca98b', '10e5a26c-867c-5134-982b-625febbd3064', 'Correct: Subnetting partitions an address block for management and routing.

Why other options are incorrect: Option A: Encryption is separate. | Option C: DNS is unrelated. | Option D: Compression is separate.'),
('37b32906-f6ad-5a92-9272-ed8f8b21f745', '714d7f53-2815-5c2c-9c78-fd6ca3b4652f', 'Correct: TTL reaches 0 after the 5th decrement at the 5th router, so the router discards it and ICMPs back.

Why other options are incorrect: Option A: TTL 0 prevents forwarding. | Option C: Routers decrement, not increment. | Option D: Fragmentation depends on MTU, not TTL.'),
('c1c35e18-9ac5-5c3d-afd2-9faef2ef57d0', '996a1853-969e-54ec-afb8-95a9471f4b74', 'Correct: 2^(32−26) = 64 total, minus 2 = 62 usable.

Why other options are incorrect: Option A: That is /27. | Option C: Forgets to subtract network/broadcast. | Option D: That is /25.'),
('12658945-ebc2-57af-a248-68b90a93af74', 'bbc227f7-467a-5f0a-ad85-d90e29a06ab6', 'Correct: /26 blocks are 0,64,128,192; 130 falls in 128–191.

Why other options are incorrect: Option A: 0–63. | Option B: 64–127. | Option D: 192–255.'),
('470c347e-25eb-548c-8031-a19f43a31ad0', 'eb045d65-8eb9-57c2-9144-7752f967d711', 'Correct: Longest prefix match wins in IP routing.

Why other options are incorrect: Option A: Shortest prefix is less specific. | Option C: Metric breaks ties after prefix. | Option D: Order does not decide.'),
('d698096e-c4c2-587b-9976-4ff476a1cba5', '9ea85bed-e4f3-55bc-8482-07264f9d6572', 'Correct: Port multiplexing lets many hosts share one public IP.

Why other options are incorrect: Option A: Inbound requires port forwarding. | Option C: Multiple hosts can be translated. | Option D: Outbound is typical.'),
('c4c715ea-f91e-522c-9808-695c31437663', 'ce3dcb64-8ea7-5249-93e7-5c655b97c7b3', 'Correct: ceil(1500/600) = 3.

Why other options are incorrect: Option A: Too few. | Option C: Too many. | Option D: Too many.'),
('6a7b2c9b-9209-5305-98ac-e3ff3cf1a431', '80d985be-a020-541a-b50b-dfb405fcd191', 'Correct: 10.0.0.0/8 is RFC 1918 private.

Why other options are incorrect: Option B: 172.16–31 is a different block. | Option C: 192.168 is different. | Option D: 10.x is private, not public.'),
('97f25507-e288-5abc-b1c1-75bd07423abf', 'f09eee61-5f35-5703-b94a-c749b1b907dc', 'Correct: Static routes are fixed configuration entries.

Why other options are incorrect: Option A: Dynamic protocols adapt; static do not. | Option C: Memory use is usually lower. | Option D: BGP is dynamic.'),
('3dd8b4ff-a4b2-5ed0-9c02-bc4d55ac5ae3', 'aa12d85b-de29-5a1c-aa9d-c4f031ad3563', 'Correct: 128-bit addresses provide enough public addresses to avoid NAT.

Why other options are incorrect: Option A: IPv6 addresses are longer. | Option C: IPsec is optional. | Option D: IPv6 works publicly.'),
('8658943b-a6f1-50b9-8aa4-a824eba36d59', 'd34a0043-2954-5455-989a-377a3acd4956', 'Correct: Entries hold next-hop and interface per destination.

Why other options are incorrect: Option A: DNS resolves names. | Option C: L2 uses MACs. | Option D: Keys are not routing.'),
('76e7d7aa-6e18-511a-a53c-9c778e4488b8', '0973ebf7-479a-5896-8837-02e9983bb305', 'Correct: Sizes match needs: /26 (62 hosts), /27 (30), /28 (14), /28 (14).

Why other options are incorrect: Option A: Wastes space on small departments. | Option C: /27 for the 50-host group is too small. | Option D: Over-allocates the first group.'),
('c66f728a-9b3f-5a1a-b89c-33ae1c1d3e99', '6b9e683e-e2f0-58f1-86a7-0bdd9788ca4f', 'Correct: The four /24s share the first 22 bits with 10.1.0.0.

Why other options are incorrect: Option B: /23 covers only two of four. | Option C: /21 is too broad. | Option D: /24 covers only one.'),
('03440713-3c61-51a1-b220-260ae2ccbdd8', 'f37c7ff7-6b8b-5070-b7c1-41754d119d99', 'Correct: Routers decrement: 3→2 (R1), 2→1 (R2), 1→0 (R3, dropped).

Why other options are incorrect: Option A: 2 remains after R1. | Option B: 1 remains after R2. | Option D: TTL 0 prevents forwarding.'),
('71a45d7e-87e6-551f-b396-943a592737f7', '6a0862e5-2961-54d8-bfb5-729f1be44f9a', 'Correct: First fragment payload 1480 bytes = 185 units of 8 bytes → offset of second fragment = 185.

Why other options are incorrect: Option A: First fragment offset. | Option C: Third fragment. | Option D: Fourth fragment.'),
('be626010-02d8-547b-baef-fc16f86fd846', '17fa4347-8098-54b0-92d6-304bd4fbc075', 'Correct: 4 borrowed bits: 2⁴ = 16.

Why other options are incorrect: Option A: 2² only. | Option B: 2³. | Option D: 2⁵.'),
('440e5250-a4bf-5b48-9c93-ad9e27d137d1', '89227780-1b29-5d90-999b-1c7f6ea1c37c', 'Correct: Transport delivers data between applications.

Why other options are incorrect: Option A: Routing is network layer. | Option C: Bits are physical layer. | Option D: Physical addresses are data link.'),
('64f82ee5-5b1a-58d6-b7a3-9406504f4e44', '2903faaf-91e0-5e6d-abac-478331f9f55b', 'Correct: TCP establishes a connection via a handshake.

Why other options are incorrect: Option A: UDP is connectionless. | Option C: ICMP is control. | Option D: IP is network layer.'),
('7612a9e9-b4c1-57d4-959d-fd8fd0e6d279', '36bd1528-9bed-5c25-ada9-8380384a46f3', 'Correct: UDP sends without a handshake.

Why other options are incorrect: Option A: TCP connects first. | Option C: SCTP is connection-oriented. | Option D: ICMP is not transport.'),
('9fad39cf-d493-510e-81db-443b60017a55', '52b09fa2-8fe7-55ad-953e-5d7b0b2984a6', 'Correct: Client sends SYN, server replies SYN-ACK, client ACKs.

Why other options are incorrect: Option B: No handshake without SYN. | Option C: FIN is teardown. | Option D: That is teardown.'),
('7bba8402-ecc2-5552-a3ae-af58a67c77a3', 'd2670047-e191-5c99-87f7-26ba1a6946bf', 'Correct: FIN initiates connection teardown.

Why other options are incorrect: Option A: SYN starts it. | Option C: RST resets. | Option D: PSH sends.'),
('4f69b91c-399e-5add-b735-b34d23b76cb4', '97a8c2f0-2019-5bb2-8392-82739112cd22', 'Correct: RST abruptly resets a connection.

Why other options are incorrect: Option A: SYN starts. | Option C: ACK acknowledges. | Option D: FIN closes gracefully.'),
('739f76bf-2af5-5c30-9aa3-271f018e4441', '57702b15-6851-5ed3-9178-e7933e4c585d', 'Correct: Ports are 16 bits (0–65535).

Why other options are incorrect: Option A: Too small. | Option C: That is an IP address. | Option D: Too large.'),
('abf79f2a-2813-59be-8f1d-dec0807f2f5b', '42253ace-b7e1-5662-bbcb-5147415ab127', 'Correct: Well-known ports are 0–1023.

Why other options are incorrect: Option A: Too narrow. | Option C: Registered range. | Option D: Ephemeral range.'),
('3564a115-c69a-548e-a46d-64dcc726a07b', '5bc5b6cf-a620-5a6f-b2c9-89592cd4a3d8', 'Correct: Ephemeral ports are typically 49152–65535.

Why other options are incorrect: Option A: Well-known. | Option B: Registered. | Option D: Out of range.'),
('511edba6-f73c-52db-a088-74264e6d5a73', 'e4ff1340-2f5e-527b-8c09-e3138fe8339c', 'Correct: A socket = (IP, port).

Why other options are incorrect: Option A: Sockets are logical. | Option C: MACs are L2. | Option D: Cables are physical.'),
('465debd6-76c0-5fb0-b020-5f6f586a3519', '08d979b9-3256-5006-9ec8-95a7f9897c43', 'Correct: UDP avoids handshake and retransmission overhead.

Why other options are incorrect: Option A: In-order reliability is TCP. | Option C: Encryption is separate. | Option D: UDP has no handshake.'),
('968fbe5f-7b4a-53db-a566-2c0ccb9aa3a1', '29918d75-ff59-5102-9d91-ceb606c2b057', 'Correct: Window-based flow control protects the receiver buffer.

Why other options are incorrect: Option A: Flow control does not speed up senders. | Option C: Fragmentation is L3. | Option D: DNS is separate.'),
('c629a626-5dbe-585d-bcf4-cd623e7cfdf5', '93b41be9-95f5-5308-97e2-d19652b2a92d', 'Correct: Congestion control protects the network from overload.

Why other options are incorrect: Option A: That is flow control. | Option C: SYN floods are attacks. | Option D: DNS is separate.'),
('7bab7006-cbff-52a9-87c3-bac32b0ec8ce', '634e9d96-dd0a-5b5e-977b-a5ff053f5a03', 'Correct: The window bounds outstanding unACKed data.

Why other options are incorrect: Option A: Encryption is separate. | Option C: DNS is separate. | Option D: Routing is L3.'),
('746d891a-73b2-5071-97e2-60dd95aeaac7', '4b8abed7-7fe5-58b2-9dea-d26a20b36954', 'Correct: Ports demultiplex segments to the right application.

Why other options are incorrect: Option A: MACs are L2. | Option C: TTL is L3. | Option D: DNS names are L7.'),
('d419c04b-809e-5bae-862e-58347bcc6eeb', '7a491d2b-cc78-5421-9822-b6adeb80ae63', 'Correct: Base TCP header is 20 bytes.

Why other options are incorrect: Option A: That is UDP. | Option B: Too small. | Option D: 40 is with max options.'),
('7fc5c1bb-b51b-5ff0-b971-749980ac4ae2', 'c864fca2-8770-55a7-8bba-fec2e802c887', 'Correct: UDP header = source port, dest port, length, checksum = 8 bytes.

Why other options are incorrect: Option A: Too small. | Option C: That is an IPv4-ish size. | Option D: TCP base header.'),
('31a19b8e-cfb9-5d15-a12d-9f52571313c1', '935170a0-2a59-546f-a13c-f56386d08542', 'Correct: TCP retransmits lost segments and reorders them.

Why other options are incorrect: Option A: UDP is usually faster. | Option C: Encryption is TLS. | Option D: Routing is L3.'),
('e854c7a1-8d15-53fc-9dcf-a30558ad9c2f', 'd752a1c4-af8c-560e-8fcf-ae986fbb68a3', 'Correct: Cumulative ACK = next byte expected.

Why other options are incorrect: Option A: ACK is about what is expected, not sent. | Option C: Window is a separate field. | Option D: Retries are not counted here.'),
('fd89b2a6-ecd8-5477-842b-a5d80c7a62a7', 'efd44983-6cd0-5aed-a47e-998903b371d6', 'Correct: Window 2000 means bytes 1000 through 2999 are in flight.

Why other options are incorrect: Option A: Only 1000 bytes. | Option C: Off by one on both ends. | Option D: Wrong end.'),
('2757d5ae-9642-5734-b612-53189e18d6fd', '717fe12f-5efe-5e78-bdab-0a67bf214939', 'Correct: DNS uses port 53.

Why other options are incorrect: Option B: HTTP is 80. | Option C: HTTPS is 443. | Option D: SMTP is 25.'),
('d22df6e5-cbf2-5de1-82f2-ac25333fddfb', 'd090d0f8-43b1-54c7-bb38-97b8ddbfaa5a', 'Correct: Timeouts and triple duplicate ACKs trigger retransmission.

Why other options are incorrect: Option A: ACK stops the timer. | Option C: Window growth is congestion control. | Option D: Fragments are reassembled at IP, not retransmitted by TCP directly.'),
('429e8219-921d-553d-b01b-004982f85ae9', '916d4ad9-3b86-5774-ba5b-db427cca52b6', 'Correct: 3000/1000 = 3 segments.

Why other options are incorrect: Option A: Too few. | Option B: Too few. | Option D: Too many.'),
('f756f479-8882-5abc-8804-6b1258f4912c', '3e8cd1c8-981c-5ef9-bcc1-2f1e36efb4bf', 'Correct: Deferring small windows/ACKs prevents inefficient tiny segments.

Why other options are incorrect: Option A: Tiny segments are the problem. | Option C: Congestion control matters. | Option D: RTT is a property, not a fix.'),
('1b0effbf-49bb-5fc1-bcd1-a851fb1d32db', '8c343c48-56c2-533e-ba77-1245c7f9f43a', 'Correct: RTT drives RTO computation.

Why other options are incorrect: Option A: Encryption is TLS. | Option C: Ports are chosen by applications. | Option D: Routing is L3.'),
('7eff2c4f-d970-5b22-8081-352d5abaabbb', '747d33de-24b3-5cfa-8602-ceb97e152978', 'Correct: One-query exchanges avoid the TCP handshake.

Why other options are incorrect: Option A: UDP is unreliable. | Option C: UDP has no encryption. | Option D: Port count is not the reason.'),
('cca41a13-989c-5302-8a05-3cb57e4e10b2', 'd26bfd27-b573-5d15-9e4c-4e3799c66b48', 'Correct: TIME_WAIT guards against stale segments being mistaken for new data.

Why other options are incorrect: Option A: It delays port reuse. | Option C: It does not block SYNs on other ports. | Option D: Not about encryption.'),
('d764efce-825a-5290-a48d-9b4787075444', 'fa994050-97af-50f3-a73e-cf54e46b5eaf', 'Correct: Slow start doubles cwnd per RTT until ssthresh.

Why other options are incorrect: Option A: That is congestion avoidance. | Option C: Slow start grows per ACK, not per byte. | Option D: It grows.'),
('37755f8c-81d9-5098-980e-99c3bb825eba', '42e58b45-c37e-557c-abf7-dcc8704d965d', 'Correct: TCP checksum includes pseudo-header (src/dst IP) + header + data.

Why other options are incorrect: Option A: Payload only is incomplete. | Option C: Header only is incomplete. | Option D: IP header is not included directly.'),
('49c3f6eb-22d6-522f-b61f-4c5a28d450e7', 'd0a055f7-b1b4-59b0-b643-496e096917e6', 'Correct: Slow start doubles per RTT: 1 → 2.

Why other options are incorrect: Option A: Initial value. | Option C: Threshold, not current. | Option D: Beyond threshold.'),
('efbce30d-e9ea-5297-b255-24eeb13c6f39', 'ff6d6353-01d4-5239-bdf2-d486a44518e7', 'Correct: Base moves to 7000; in-flight = 9000 − 7000 = 2000.

Why other options are incorrect: Option A: ACK not applied. | Option C: Ignores ACK. | Option D: Wrong in-flight amount.'),
('006aefb4-2171-5ce8-b097-864bfa3212f8', 'f4669736-e138-57ae-844a-da942ddccb25', 'Correct: Triple dup ACKs indicate loss; sender fast-retransmits before RTO.

Why other options are incorrect: Option A: Timeout is slower. | Option C: SYN flood is an attack. | Option D: RST is separate.'),
('39ea474f-8b6d-520f-8517-cdc50715a2df', '585037e9-19e0-52b4-8dc2-9cbb67dc6022', 'Correct: Timeout resets cwnd to 1; triple dup ACK halves it.

Why other options are incorrect: Option A: ACK increases cwnd. | Option C: Triple dup ACK halves (fast recovery). | Option D: New connection resets but the question is about ongoing cwnd reduction.'),
('930be405-d32c-5d64-8f76-97414c6b8c7f', '922ddc55-f85b-59e8-989c-1a080ab3985e', 'Correct: 4 KB per 100 ms = 40 KB/s.

Why other options are incorrect: Option A: Units error. | Option C: Off by 10. | Option D: Off by 100.'),
('fc541195-dab6-5755-bdbd-9d5af671a910', '9a587273-bcb8-5d15-83dd-e8d64d30afa9', 'Correct: Wi-Fi = 802.11.

Why other options are incorrect: Option A: 802.3 is Ethernet. | Option C: 802.15 is PAN/Bluetooth. | Option D: 802.16 is WiMAX.'),
('b0454667-97c7-5a1f-b411-9e3d6770afff', 'd0c9028a-5739-5bcf-97c2-f710c89ad464', 'Correct: APs bridge Wi-Fi clients to the wired LAN.

Why other options are incorrect: Option A: DNS is separate. | Option C: APs are not routers by definition. | Option D: MACs are assigned in hardware.'),
('74392cd1-a8d1-53b8-91ae-4a94cc5202dd', '0897ed88-4651-5785-9ff7-dcb347d62357', 'Correct: SSID = network name.

Why other options are incorrect: Option B: BSSID identifies the AP. | Option C: Keys are separate. | Option D: Channels are separate.'),
('74a6a7c7-8dc4-576b-b775-2eec236206a8', 'ac3df04e-9631-5e4d-8c21-5382d5091c11', 'Correct: 2.4 and 5 GHz are the main Wi-Fi bands.

Why other options are incorrect: Option A: 1 and 10 GHz are not standard here. | Option C: These are millimetre bands. | Option D: These are far below Wi-Fi.'),
('db265dad-2a67-5049-9d20-22a578893b1b', '33887de1-9d30-5a12-9c91-e5e6496fb043', 'Correct: Bluetooth is a PAN (802.15.1).

Why other options are incorrect: Option A: WAN is wide area. | Option C: MAN is city-scale. | Option D: Satellites are separate.'),
('4c1fe655-62de-5c66-9821-7deb4a623d43', 'a589d1b3-33f5-591c-838b-7bffa7d5ecaf', 'Correct: A base station covers a geographic cell.

Why other options are incorrect: Option A: Coverage is local. | Option C: Mobile devices are served. | Option D: Voice and data both.'),
('fe86650b-4db6-588f-b150-50b714d5ee8b', '968aa33b-4973-5942-95db-7f509909550e', 'Correct: Infrared is blocked by walls and needs line of sight.

Why other options are incorrect: Option B: Infrared is not underwater. | Option C: Skywave is HF radio. | Option D: Sunlight is not required.'),
('fc838651-66f4-5071-82f0-9ec7ea5b8dd3', 'e9ed40c7-afdd-5352-9d87-2ac0733fcada', 'Correct: Lower frequencies penetrate better and travel farther.

Why other options are incorrect: Option B: 5 GHz is faster. | Option C: 5 GHz has more channels. | Option D: 2.4 GHz is affected by microwaves.'),
('e5872ba7-ee90-5640-9577-1a1e5ffba4e0', '6fff9994-7379-5ea9-a4f8-599aa6ed18f2', 'Correct: WPA2/3 secure the wireless link.

Why other options are incorrect: Option A: Range is radio physics. | Option C: DHCP assigns IPs. | Option D: Channels are radio config.'),
('2173b946-ef36-5776-a3f4-6be1afb4569b', '2e55d7e8-c881-5c3a-a74e-b2d278c0ca1e', 'Correct: NFC is near-field, roughly a few centimetres.

Why other options are incorrect: Option B: That is cellular/WAN. | Option C: That is Wi-Fi. | Option D: Beyond NFC.'),
('ce9e3197-273a-5b89-bb0d-c19c3a3b2259', '9eec3f3e-87b0-5ffc-86c1-53a3bdb93d44', 'Correct: Ad hoc is peer-to-peer without an AP.

Why other options are incorrect: Option A: That is infrastructure mode. | Option C: Ad hoc does not need cellular. | Option D: Ad hoc is wireless.'),
('e5a4f628-cb47-5b3e-b346-4cf3fdb518d5', '84210f12-1484-536a-96a9-2004d72bd33c', 'Correct: Roaming transfers the session as the client moves.

Why other options are incorrect: Option A: That is service change. | Option C: Encryption is separate. | Option D: Power control is separate.'),
('0e6e8991-79a4-5572-8cb5-1bcc91dfaddd', 'f98011b0-a818-5ce3-b586-d68b3639997e', 'Correct: Wi-Fi uses collision avoidance.

Why other options are incorrect: Option A: CSMA/CD is wired Ethernet. | Option C: Token ring is a different LAN. | Option D: Polling is not the 802.11 method.'),
('1108df53-6925-5526-bd73-8e543ff96755', 'f0660295-281d-5ddf-8399-9e008d4f83c2', 'Correct: The station''s own signal overwhelms detection, so it avoids rather than detects.

Why other options are incorrect: Option A: Collisions occur. | Option C: CA adds overhead. | Option D: The reason is technical.'),
('7f5ed97a-2faa-5110-8fb9-0bc4b7ab09d6', 'c7d1024a-1f64-5939-bca4-a6fefe78a923', 'Correct: Carrier sensing fails because they are out of range of each other but not the AP.

Why other options are incorrect: Option B: SSID hiding is separate. | Option C: Stations do not ''refuse'' silently. | Option D: Shared antennas are hardware, not a topology issue.'),
('71499c66-bb7b-5dbc-a8a5-3565a270f318', 'c012bc8f-0eaf-5794-8aff-67d5d836f17f', 'Correct: 1, 6, 11 are spaced to avoid overlap.

Why other options are incorrect: Option A: Adjacent channels overlap. | Option C: Close spacing overlaps. | Option D: Close spacing overlaps.'),
('4cc2358b-3003-5d57-bb01-b6eb2a1e7786', 'ac541331-780c-5f76-9fc0-87ef54a66d7f', 'Correct: Handover keeps the session alive across cells.

Why other options are incorrect: Option B: File transfer is separate. | Option C: DHCP assigns IPs. | Option D: MACs do not move.'),
('d58b71b7-325a-5dc1-bc9f-ca9209b86d7f', '48e46501-69b9-5b94-abe6-1476a3b169ba', 'Correct: Higher frequencies suffer more path loss at the same distance.

Why other options are incorrect: Option A: It grows. | Option C: Frequency changes the loss. | Option D: No such cutoff exists.'),
('46061548-fc7d-5596-9e14-efb662f53ab5', '235a4984-4e04-55d7-a344-5a2e25adac6d', 'Correct: Random backoff reduces synchronized retries.

Why other options are incorrect: Option A: Encryption is separate. | Option C: Power control is separate. | Option D: Backoff does not switch channels.'),
('2b6970dd-ae0f-5bcd-a957-0206a7c022e7', '74789d8c-af44-5ab0-90ac-eb9f29f2834a', 'Correct: WPA3 uses SAE (Dragonfly) for a more secure handshake.

Why other options are incorrect: Option A: Throughput is not the goal. | Option C: SSID length is unchanged. | Option D: Channel width is separate.'),
('09983658-9e18-5dcc-9a2b-6fbdb9da1ae9', 'c8a22435-2acb-5c59-9a6a-e472de170b36', 'Correct: 20e6 × 0.7 = 14 Mbps.

Why other options are incorrect: Option A: Off by 2. | Option C: Off by 5. | Option D: Off by 10.'),
('970fdd0b-681d-53cc-91f1-cf28c4814901', '1fc6970d-684f-59b3-af5e-c381413ac581', 'Correct: Co-channel interference is the dominant source when two APs use the same channel.

Why other options are incorrect: Option A: Channel 1 is far. | Option C: Ovens affect 2.4 GHz but co-channel AP is worse here. | Option D: Bluetooth is a smaller interferer.'),
('78687d48-906b-5da7-a86c-6be81fff7db1', '73577582-789c-510f-988d-bf24e065fca7', 'Correct: CW starts at 8 and doubles each collision: 8 → 16 → 32, so after 3 collisions CW = 16 after the third doubling from a higher base. Standard backoff uses 2^min(n,10); the number of slots doubles after each collision, so 16 is the standard early value.

Why other options are incorrect: Option A: Base. | Option C: One step too far. | Option D: Two steps too far.'),
('69a9df3d-79ad-5131-819e-ad6e213916cd', '5b521813-bdc2-500a-97a4-38bc20c78bda', 'Correct: Data link frames data and manages hop-to-hop delivery.

Why other options are incorrect: Option A: Routing is L3. | Option C: Encryption is separate. | Option D: DNS is L7.'),
('2d82b64d-e1ae-5497-912c-7b54d38051c4', 'e758b68b-1e0d-5875-845b-6360f3a926c2', 'Correct: Standard Ethernet MACs are 48 bits.

Why other options are incorrect: Option A: Too small. | Option B: That is IPv4. | Option D: Too large.'),
('081c7eab-f73a-542e-9068-50116ba4b515', 'b25e0f5b-738f-5159-9902-27cb34a990fd', 'Correct: Ethernet = 802.3.

Why other options are incorrect: Option B: Wi-Fi. | Option C: PAN. | Option D: WiMAX.'),
('3c4fde64-d2ad-507f-8685-cbce7d66bf34', 'acd9e5b9-2fa3-54fc-bf89-688ae6807ba2', 'Correct: ARP maps IP → MAC.

Why other options are incorrect: Option A: That is DNS. | Option C: Ports are transport. | Option D: That is transport demultiplexing.'),
('e4f78125-a810-558c-9ef8-456b58d0c548', 'de7641b6-b4ce-57cb-9916-307d5d8f3e42', 'Correct: CRC detects transmission errors.

Why other options are incorrect: Option A: Encryption is separate. | Option C: Routing is L3. | Option D: Addressing is separate.'),
('b931a442-a31c-511b-bba8-03ed2a5165b6', '4de48ca2-a8b6-5314-b2bc-6c45d58cfd8f', 'Correct: Wired Ethernet uses collision detection.

Why other options are incorrect: Option A: Wi-Fi uses CSMA/CA. | Option C: Bluetooth uses different MAC. | Option D: Cellular is scheduled.'),
('ce93cacf-8bc9-51a2-bd26-c6156360c20e', 'dd5235f5-cdb8-58c1-a83c-5a0efff2274b', 'Correct: Collision domain = devices whose transmissions can collide.

Why other options are incorrect: Option A: That is broadcast domain. | Option C: VLAN is a logical network. | Option D: The internet is a network of networks.'),
('1865b897-143b-541f-b2b2-5bb265c9892b', '92175487-8177-5c71-9d98-4ebd69b4d14c', 'Correct: Broadcast domain = devices that receive each other''s broadcasts.

Why other options are incorrect: Option B: That is a collision domain. | Option C: Routing domain is separate. | Option D: Subnets often align but are not the definition.'),
('99f6511a-2791-53fe-b3a6-424e9dcfb9cb', '043e0b6c-e280-59c0-bddc-565fed3e766f', 'Correct: VLANs segment L2 broadcast domains.

Why other options are incorrect: Option A: Encryption is separate. | Option C: Routing is still needed. | Option D: DHCP assigns IPs.'),
('96436846-0aab-5d92-982a-71d889a20a3b', 'f114302e-b5c7-5589-83dc-f3a9c6a7e84a', 'Correct: STP blocks redundant paths to prevent L2 loops.

Why other options are incorrect: Option A: Encryption is separate. | Option C: STP disables some links. | Option D: MACs are hardware.'),
('5f3b9627-8750-5552-9717-784e3cece71b', 'eed438d6-c4fc-54dd-852c-59765cb6e3e1', 'Correct: Switches learn MACs and forward selectively.

Why other options are incorrect: Option A: Hubs flood; switches do not. | Option C: Switches do not encrypt by default. | Option D: Both need power.'),
('a8bfffc3-0650-5760-8247-524c2ba8acb4', '3fc616c0-83d5-50e6-8dce-cc19954321f1', 'Correct: Standard Ethernet MTU = 1500 bytes.

Why other options are incorrect: Option A: Too small. | Option B: Too small. | Option D: Jumbo frame size.'),
('0b4f4257-8e58-5786-b09f-f6be4e94c192', '8ab28939-7006-5f83-bfaa-8c701da02796', 'Correct: PPP is a point-to-point L2 protocol.

Why other options are incorrect: Option A: Wi-Fi uses 802.11. | Option C: Data centres use Ethernet. | Option D: Cellular core is separate.'),
('1151d8b6-ced6-588d-8eaa-fca7458cda23', '6616a199-5767-5f51-a023-2d9c1442a819', 'Correct: Known unicast destinations are forwarded to the learned port.

Why other options are incorrect: Option A: Encryption is separate. | Option C: Disabled ports drop. | Option D: Switches forward L2, not by IP header.'),
('ad8016c5-714e-52e0-9604-fbf5b590ed4a', '357d4525-d370-59dc-9cc9-5b7163c60fc4', 'Correct: Unknown unicast is flooded until the MAC is learned.

Why other options are incorrect: Option A: Dropping would prevent learning. | Option C: Gateway-only is not the default. | Option D: Encryption is separate.'),
('f02d882f-ba1c-504c-91d9-756c62dc9673', '4d4f69de-cae7-5f0e-8b62-e4339b732090', 'Correct: ARP request is broadcast so the target can reply.

Why other options are incorrect: Option A: The target''s MAC is unknown. | Option C: ARP uses broadcast, not multicast. | Option D: ARP is not anycast.'),
('237eb3b4-63dd-5fed-b0d9-4a1913f8cddd', 'f2764373-8677-5209-b7f6-dfb23f846157', 'Correct: Per-port forwarding isolates collision domains.

Why other options are incorrect: Option A: Encryption is separate. | Option C: Switching speeds things up. | Option D: Switches are wired.'),
('9ebbf73a-7d53-55c9-830e-342e1e95f6f3', '33bbc38c-5202-53fe-975d-315a3c80d8ab', 'Correct: 802.1Q inserts VLAN tags in Ethernet frames.

Why other options are incorrect: Option B: 802.1X is port-based authentication. | Option C: 802.3af is PoE. | Option D: 802.11n is Wi-Fi.'),
('9f5376b7-fb47-56bb-be12-60058e19a6a5', '669a408e-065d-5c86-910a-86c8d992be76', 'Correct: Binary exponential backoff reduces synchronized retries.

Why other options are incorrect: Option A: Immediate retry would collide again. | Option C: Disabling is not recovery. | Option D: Power control is separate.'),
('40a448c1-d00a-5dbf-bbe5-52c2d5586a5b', '3b75a13a-c6b3-55ad-8e91-d3a0e12a47bd', 'Correct: Caching avoids re-issuing ARP for known peers.

Why other options are incorrect: Option A: Encryption is separate. | Option C: Routing is L3. | Option D: Collision detection is separate.'),
('8521da19-7dd3-5819-b5cf-74ecf7c1b7d6', '7cc67f2d-f17c-570e-b894-e6520310e290', 'Correct: A hub is one collision domain; each switch port is its own.

Why other options are incorrect: Option B: Hub is one domain. | Option C: Switch ports are separate. | Option D: Reverse of the truth.'),
('3651b452-8586-5d31-8e6e-2ff6604274cc', '6d789581-2549-5b14-bcba-442c4ac699b1', 'Correct: A CRC with r check bits detects bursts up to r+1 bits.

Why other options are incorrect: Option A: Undersells the guarantee. | Option C: This is not the standard guarantee. | Option D: No CRC catches every burst length.'),
('15bc1086-587b-598a-9b9e-bda72873473d', '4931c5ab-470c-5d9b-b8a5-c2aed11b1a0b', 'Correct: STP disables redundant links to prevent broadcast storms.

Why other options are incorrect: Option A: Blocking all ports would break the network. | Option C: Multicast is separate. | Option D: Encryption is separate.'),
('ffaa5ec7-d4fa-5803-b5c8-78ba16e1173e', '153fd0a1-6ba1-56dc-9ad5-7e0cbbf73f7c', 'Correct: A firewall permits or denies traffic according to a rule set.

Why other options are incorrect: Option A: File encryption is separate. | Option C: DHCP assigns addresses. | Option D: DNS resolves names.'),
('3173fde1-68ab-5bba-b597-4acd05a0206e', '5b199a97-f906-54c5-a79a-9ae3bdbbb7df', 'Correct: A VPN encrypts traffic between endpoints over a public network.

Why other options are incorrect: Option A: VPNs add overhead, not speed. | Option C: MACs are hardware. | Option D: DNS is separate.'),
('f424de98-a62e-5a8b-ba41-45877e41bee0', '880a7d04-b55e-5abb-b769-3f5a95d22ef8', 'Correct: MITM places the attacker between sender and receiver.

Why other options are incorrect: Option A: Powering off is a denial of service. | Option C: Flooding is DoS. | Option D: Password guessing is credential attack.'),
('015ea059-4f11-5139-9e72-15e2912a07b8', '67e0aecf-ce56-595b-80db-06605bb2e531', 'Correct: Spoofing falsifies the source IP to hide origin or bypass filters.

Why other options are incorrect: Option A: IPsec encrypts; spoofing does not. | Option C: Dual-homing is separate. | Option D: Blocking is a control.'),
('1a38c2a3-b10f-5d39-b2ba-709cbb1f8fe3', 'a8f63cda-26ae-561e-9692-e160fa1640d3', 'Correct: Distributed denial of service exhausts resources from many hosts.

Why other options are incorrect: Option A: Credential theft is separate. | Option C: Ransomware encrypts disks. | Option D: Key capture is cryptanalysis.'),
('2f9011dc-ae97-50da-97b4-84587d20e115', 'b694c058-afb1-5eef-a025-4e1f0a2e9bdd', 'Correct: TLS encrypts and authenticates application data over TCP.

Why other options are incorrect: Option A: Routing is L3. | Option C: DHCP assigns IPs. | Option D: Switching learns MACs.'),
('a35dab78-1719-50a3-b814-161ce168bbe7', '53060000-66e9-5b46-b59c-b51a1a601f52', 'Correct: IPsec protects IP packets at the network layer.

Why other options are incorrect: Option A: TLS is application. | Option C: MACsec is L2. | Option D: Physical is raw bits.'),
('e9edb90c-f15f-5f41-a4ee-e0c6ccdb4e35', '4030ab5e-e529-544c-8cea-a81941411413', 'Correct: IDS is passive detection; IPS is inline blocking.

Why other options are incorrect: Option A: Blocking is IPS. | Option C: Encryption is separate. | Option D: DHCP assigns IPs.'),
('aa0131fb-2e5e-5c09-ab1e-201750f40a4f', '7cf65bb0-a7db-514a-82eb-5079001e417b', 'Correct: DMZ isolates externally facing services from the trusted LAN.

Why other options are incorrect: Option B: Rules implement policy; DMZ is architecture. | Option C: VPN is separate. | Option D: DNS is separate.'),
('b6435d1e-e8f3-5bfd-b0a9-69d00202f3a4', 'bd676150-25df-56d9-8329-70b184bf04a6', 'Correct: Phishing manipulates users into disclosing secrets.

Why other options are incorrect: Option A: Flooding is DoS. | Option C: Encryption is technical. | Option D: Routing loops are separate.'),
('99edce30-b342-52fc-9a8a-dacf71f97ef8', '0ad87d0c-174f-5a0b-a20e-41b3c7c050e8', 'Correct: Zero trust verifies every request regardless of network location.

Why other options are incorrect: Option A: Perimeter trust is the classic model. | Option C: VPN alone is not zero trust. | Option D: Admins are also verified.'),
('6acf1012-fa31-5994-a119-85c975069ff1', '5037184b-c464-59bd-b461-768fd78d6cef', 'Correct: Port scans reveal which services are listening.

Why other options are incorrect: Option A: Encryption is separate. | Option C: DHCP assigns IPs. | Option D: Bandwidth is unrelated.'),
('55023be7-f685-5223-afc9-ac997e25b99d', '791abe02-4091-5340-a91f-9b7b8e5d072f', 'Correct: Segmentation confines lateral movement.

Why other options are incorrect: Option A: Bandwidth is separate. | Option C: Firewalls remain essential. | Option D: Encryption is separate.'),
('2050e888-00da-5dc3-be22-ba6aa3ca10f8', 'dbc1ebe6-2713-5858-8632-250283488872', 'Correct: Stateless filters evaluate rules per packet; stateful firewalls track sessions.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Authentication is separate. | Option D: Blocking all is a policy, not a definition.'),
('99b230fe-1c31-5568-b798-64ec22fb8440', '73752859-a7e7-5719-b7f6-9febac500c9f', 'Correct: Certificates bind a public key to an identity verified by a CA.

Why other options are incorrect: Option A: Compression is separate. | Option C: MACs are hardware. | Option D: Routing is L3.'),
('7d4d465e-116d-59aa-9788-44be51ba1e8b', 'c83d7faa-ec3b-539e-8ec0-df65eb98031a', 'Correct: Half-open SYNs exhaust server connection state.

Why other options are incorrect: Option B: Checksum is not the target. | Option C: Timers are secondary. | Option D: Windows are separate.'),
('755cd34e-7ad0-550b-8d22-427b975ea3cd', '46407580-c9b2-598b-8c17-06314bb8824d', 'Correct: TLS encrypts application data in transit.

Why other options are incorrect: Option A: Destination IP is still visible. | Option C: Port 443 alone means nothing. | Option D: Wi-Fi remains on.'),
('e7b939dd-0cfc-59f9-9b8e-c13ef6098698', '39224230-a946-5894-b981-8de2fa20deeb', 'Correct: A reverse proxy fronts backend services and can terminate TLS.

Why other options are incorrect: Option B: DHCP assigns IPs. | Option C: Backups are separate. | Option D: DNS is separate.'),
('0dc4afc3-fb02-583a-90b0-8e5c9d7045dd', 'c1ae963e-fe83-51a8-b2e0-66e569ae39ae', 'Correct: Transport mode keeps the original IP header and protects the payload.

Why other options are incorrect: Option A: That is tunnel mode. | Option C: Headers are partly covered. | Option D: Payload is protected.'),
('83167c5b-1d54-5994-98d5-df3dfffbe657', '63b6fc6c-3657-51b3-a76a-0fc2a4b75f93', 'Correct: Rate limits cap request volume per source.

Why other options are incorrect: Option A: Credential theft needs other controls. | Option C: DNS poisoning is separate. | Option D: Disk encryption is storage.'),
('c3b6850a-9572-5b0e-b380-066f15a0932e', 'd41b8dc1-774f-5c45-8a64-171e1ddc3660', 'Correct: Stateful firewalls allow return traffic matching an established session.

Why other options are incorrect: Option A: This is stateless behaviour. | Option C: Re-authentication is not part of firewall state. | Option D: NAT rewriting is separate.'),
('a2c71ce5-b4f7-549a-9424-de3dc73feebe', 'b9823bc2-06e3-58d2-a811-0d19c435fc32', 'Correct: Browsers reject untrusted CA chains, blocking the spoofed identity.

Why other options are incorrect: Option A: Expiry is secondary. | Option C: Port is not the check. | Option D: TLS uses TCP.'),
('aaf18bb8-3b08-5a18-b688-875b818b88b3', 'c12c51e9-0e68-595f-8f46-337a0b6fad34', 'Correct: Scrubbing and anycast spread and clean traffic before it reaches the link.

Why other options are incorrect: Option A: TLS does not stop volumetric floods. | Option C: Longer timeouts worsen the impact. | Option D: Passwords are irrelevant to volume.'),
('950b9f1b-fa66-5901-8e1c-00e5bca5d214', '89d4fa1d-d030-5ef5-bcf8-d252c34e14ff', 'Correct: SDN centralises control logic, separate from forwarding hardware.

Why other options are incorrect: Option A: Client-server is an application model. | Option C: IPv6 coexistence is separate. | Option D: Wired/wireless are media.'),
('510d26c7-e072-5082-842b-c88f1916bede', '559a100f-a7d8-5035-a770-6b8e69c93727', 'Correct: 5G is the cellular standard succeeding 4G LTE.

Why other options are incorrect: Option B: 5 GHz is a Wi-Fi band, unrelated. | Option C: Ethernet has no 5G version. | Option D: Data plans are commercial.'),
('96bbce2e-977b-5197-b3e1-f913996b9ff1', '6bef8196-d3e1-557c-83de-d4910365ba36', 'Correct: NFV replaces dedicated appliances with software on commodity hardware.

Why other options are incorrect: Option A: Dedicated appliances are the traditional model. | Option C: Browsers are clients. | Option D: Satellites are a medium.'),
('98d6fec2-cd4d-5991-9796-669830fde873', '7b29ce09-8a0a-58fb-a873-74b8818db4b8', 'Correct: IoT connects physical devices that sense and communicate.

Why other options are incorrect: Option A: Browsers are clients. | Option C: Languages are tools. | Option D: Search engines are services.'),
('a8adea68-1e3c-5ea2-85db-9dad5b151583', '567ecc4c-5ee3-5844-a14e-b36ba7f8c8ac', 'Correct: Edge computing reduces latency by processing near the source.

Why other options are incorrect: Option A: Distant data centres are the centralised model. | Option C: Edge still uses networks. | Option D: Tapes are archival storage.'),
('98683787-9014-5bfa-9518-986d14cfd577', '4f69b0a6-2c64-59dd-8c2d-bfc9084db7f2', 'Correct: IPv6 provides a vastly larger address space.

Why other options are incorrect: Option A: Routers remain. | Option C: Ports remain. | Option D: Encryption is separate.'),
('363feebd-37e5-5e59-842b-22cceedcfe70', '6e28e152-0106-527c-8197-07acf1cf095d', 'Correct: OpenFlow installs flow rules on switches.

Why other options are incorrect: Option A: Encryption is TLS. | Option C: DHCP assigns IPs. | Option D: DNS resolves names.'),
('773bb293-bca4-55c4-8194-1a5187182ce8', '24224cfa-9cfd-589e-92d2-cca008d5bfc8', 'Correct: 5G targets higher throughput and lower latency.

Why other options are incorrect: Option A: Shorter life is not a goal. | Option C: Base stations remain. | Option D: 5G is wireless.'),
('df6fac6e-7333-5a31-a7ad-274b7069c9f2', '7e70c0b1-0fcc-5d79-8fb3-ca64ad2f5215', 'Correct: Slices are isolated virtual networks tuned to different needs.

Why other options are incorrect: Option A: Cables are physical. | Option C: Routing is deliberate. | Option D: Slices differ by design.'),
('1c5088b0-27d5-5fbb-973f-73848b487670', '78948bad-3630-5569-830f-48b01c4216d2', 'Correct: High frequencies allow wide bandwidth but limited range.

Why other options are incorrect: Option A: Lower bands suit long range. | Option C: mmWave is wireless. | Option D: Broadcast is separate.'),
('2dc12a05-f904-5c9b-81b0-daaced040538', '35d93637-84ee-5fb8-b2f7-2781a29bb643', 'Correct: QoS schedules and prioritises traffic classes.

Why other options are incorrect: Option A: DNS resolves names. | Option C: Cable length is physical. | Option D: Encryption is separate.'),
('6df38096-ed7d-55df-ae87-b3370ba9a810', '260fc79a-e800-5120-a365-0d256fdf9d85', 'Correct: Wi-Fi 6 = 802.11ax.

Why other options are incorrect: Option B: 802.11b is an early standard. | Option C: 802.15.4 is low-power PAN. | Option D: 802.3af is PoE.'),
('d9aca348-b6cb-5f4c-9a3b-02ac0b386b23', '3dd97ead-7b48-5cc5-98f2-12bc8fd5e753', 'Correct: MQTT is a compact pub-sub protocol for constrained devices.

Why other options are incorrect: Option A: Email uses SMTP. | Option C: FTP is file transfer. | Option D: SSH is remote terminal.'),
('c25b34ef-50fe-5b93-a741-6e6d71d7f746', '5aa2036a-6116-5147-bfc0-b8227a2b8cb5', 'Correct: The controller has a global view and programs devices.

Why other options are incorrect: Option A: Caching is separate. | Option C: Power is physical. | Option D: Conversion is modem work.'),
('c418a183-d126-50aa-a255-c60d77913243', '0cdf4e88-d6a6-553f-854a-576c9ebf4335', 'Correct: Southbound (e.g. OpenFlow) reaches the data plane.

Why other options are incorrect: Option B: That is northbound. | Option C: Controller-to-controller is a different interface. | Option D: Application-to-application is unrelated.'),
('4338bbfb-e4a6-5aae-abf4-8e67def85410', '12b2cd62-62ac-575f-94aa-078844c254c7', 'Correct: 5G defines enhanced broadband, ultra-reliable low-latency and massive machine-type.

Why other options are incorrect: Option A: Cloud models. | Option C: Network scales. | Option D: Application protocols.'),
('2c3f0481-0a07-5524-ae03-f13b8d9229fb', '0756ee59-853c-5e9a-bd9d-d190544ab729', 'Correct: Label switching is faster and supports traffic engineering.

Why other options are incorrect: Option A: MPLS avoids full lookups. | Option C: DNS is separate. | Option D: Paths are deliberate.'),
('b6885ce0-818c-56eb-9489-501158c98fda', '59d2ef6d-fb12-58ce-a982-a75c94d1e048', 'Correct: Software functions scale elastically on commodity hardware.

Why other options are incorrect: Option A: Licensing still exists. | Option C: NFV does not remove licensing. | Option D: Operators remain.'),
('793cfd8b-93a9-5939-9468-aa6b213cfd90', 'c1c7af9e-b623-5326-88bf-80cd56cc3295', 'Correct: Shorter physical distance reduces round-trip delay.

Why other options are incorrect: Option A: Edge has its own risks. | Option C: Edge still uses networks. | Option D: Edge resources are limited.'),
('c06c7fd3-3299-5b72-bbdc-5819de22f682', 'a6a337f2-35a1-59bf-a676-a1453015a9f9', 'Correct: Dual-stack nodes support both protocols concurrently.

Why other options are incorrect: Option B: Translation is NAT64/DNS64. | Option C: Tunnelling is a different mechanism. | Option D: IPv4 remains enabled.'),
('181f3a88-8fa7-5797-90ec-f4426062a368', '54bde9fa-53de-58ca-bd40-abd696fdaa48', 'Correct: One-way time 0.5 ms → 200,000 × 0.0005 = 100 km.

Why other options are incorrect: Option A: Halves one-way time again. | Option C: Uses full RTT as one-way. | Option D: Uses c in vacuum with full RTT.'),
('e258618d-e270-5d5d-bac4-cb99c66e9af1', '8e05beff-1438-5202-b400-157cf87165dd', 'Correct: SNR = 100. C = 100e6 × log2(101) ≈ 666 Mbps.

Why other options are incorrect: Option A: Reports log2(101) only. | Option B: Uses SNR ratio 20 instead of 100. | Option D: Multiplies bandwidth by SNR.'),
('b761b1b1-ad33-5405-aab8-4516a9160851', 'c8f9f5d2-6120-5206-9445-59b75d7c9fbf', 'Correct: 128 − 64 = 64 host bits → 2^64 addresses.

Why other options are incorrect: Option A: IPv4 space. | Option B: Prefix length, not count. | Option D: Whole IPv6 space.'),
('7a3cf3ec-e06a-5bad-8d71-d203a1ec847b', '9cb47532-bd49-5157-be8c-593163f71822', 'Correct: Cybersecurity protects digital assets.

Why other options are incorrect: Option B: CPU design is hardware. | Option C: CSS is styling. | Option D: Databases are one part.'),
('f8357bcc-ef09-5745-a00e-ebc9377188f7', 'd45c8c27-5451-51d0-8e36-8f0588fb91e8', 'Correct: CIA = Confidentiality, Integrity, Availability.

Why other options are incorrect: Option B: Not the triad. | Option C: Not the triad. | Option D: Not the triad.'),
('635c558d-7e50-52a4-9ab8-72d6325329a3', '63e236ab-26e2-5e9c-b7e0-1fffba42382c', 'Correct: Confidentiality protects secrecy.

Why other options are incorrect: Option B: Availability is separate. | Option C: Integrity is separate. | Option D: Crash prevention is availability.'),
('468f0fe5-4cf7-54bd-bf53-8102b9486430', '96bd39f7-9859-5532-b107-ea9e9328e612', 'Correct: Integrity protects against unauthorized change.

Why other options are incorrect: Option B: Secrecy is confidentiality. | Option C: Online is availability. | Option D: Anonymity is separate.'),
('0301d5be-980c-5fd8-bec0-49a6075ab729', '4dbddd36-7985-5d6a-9103-fd584c90d51f', 'Correct: Availability ensures timely access.

Why other options are incorrect: Option B: Reads are allowed. | Option C: Passwords should not be shared. | Option D: Firewalls should be enabled.'),
('8d95dc6a-8678-5c26-b6f1-6f27fb7751bd', 'dcdddadb-be53-5598-9e19-07c3abaf2358', 'Correct: Vulnerabilities are exploitable weaknesses.

Why other options are incorrect: Option B: Firewalls are controls. | Option C: Cables are physical. | Option D: Keys are cryptographic material.'),
('c7e14324-26f2-5af1-9c8f-d7942c92c634', '2af482c1-5b8e-5dc7-9830-475a7895eff0', 'Correct: Threats can cause harm.

Why other options are incorrect: Option B: Threats are not safety. | Option C: Passwords are credentials. | Option D: Protocols govern communication.'),
('38e86d4f-4aee-5dc7-b2c5-5164ebf96c11', 'bfa9f54c-1fc1-5794-934e-da87a215cdf8', 'Correct: Risk combines likelihood and impact.

Why other options are incorrect: Option B: Users are not risk. | Option C: Firewalls are controls. | Option D: Password length is one factor.'),
('914d2303-e8e5-59f5-b145-b528f14e5311', 'c857db5f-1417-5552-94dd-9d854e639338', 'Correct: Layered controls provide redundancy.

Why other options are incorrect: Option B: Multiple layers are used. | Option C: Controls remain. | Option D: Passwords should not be shared.'),
('9468a9ed-2aa2-5024-9317-97107dcef612', 'fbd9b525-7412-5f7a-aa30-5281a2d2fa1b', 'Correct: Least privilege limits damage.

Why other options are incorrect: Option B: All permissions is unsafe. | Option C: Some permissions are needed. | Option D: Shared admin accounts are risky.'),
('67a68334-eb29-5de0-bcb9-1aeb080f0f07', 'e2b311af-cd89-571a-b514-3863e9689eef', 'Correct: Attack surface includes exposed entry points.

Why other options are incorrect: Option B: Firewalls are controls. | Option C: Cables are physical. | Option D: Passwords are credentials.'),
('2a499719-f777-5fea-947e-75fb1761362b', 'f6f1c4f6-1ea3-5d9d-9eba-26ca23090a33', 'Correct: Less exposure reduces risk.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Users remain. | Option D: Firewalls remain.'),
('97235fae-c87c-5802-9151-8ef37812b057', 'bebc9f00-4cd9-5242-aad4-ee33a9bcd0a4', 'Correct: Secure development addresses threats.

Why other options are incorrect: Option B: Speed is performance. | Option C: Cost is project management. | Option D: Features are functionality.'),
('47a49d62-ec65-5c33-8f3d-3a77ac31e16a', '9cbbd375-159f-5acb-8775-dddb65f4c960', 'Correct: Validation blocks malicious input.

Why other options are incorrect: Option B: Speed is unrelated. | Option C: Usability is separate. | Option D: Code size is separate.'),
('b81f8556-a636-5d65-a2bc-f9e968a7784a', '08ba2d52-4d17-5558-a79a-c58333a4c3bb', 'Correct: Standards guide safe coding.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('2c97ed67-af2e-54eb-88b6-35678a1a3074', '6cb7587d-abb1-59f1-bffe-d8c861c8e45e', 'Correct: Threat modeling finds risks early.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('1aa44850-066d-57ae-bbb2-cef220a9af1a', '2f9c44d7-8872-5b3d-a4b3-212f4ede1b45', 'Correct: Security is continuous.

Why other options are incorrect: Option B: Late testing is costly. | Option C: Testing is necessary. | Option D: Reviews remain valuable.'),
('3783c803-1d30-50bb-8d72-f35ae5c0e09a', '151a3d92-c09f-573e-8d99-e1cb8071a527', 'Correct: Early fixes avoid expensive rework.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Tests remain. | Option D: Deployment continues.'),
('3f4c69f9-a953-52b8-8b50-48e780adec8d', '4ecd0a51-2f7f-5268-bf7f-fe98f9c26f09', 'Correct: Authentication proves identity.

Why other options are incorrect: Option B: Integrity is separate. | Option C: Availability is separate. | Option D: Bandwidth is networking.'),
('1886523e-5ef0-52b6-a777-3bfa4c05dbb1', '8799dae4-a926-54fb-bc2e-925a6d2e0976', 'Correct: Authorization controls permissions.

Why other options are incorrect: Option B: Authentication identifies. | Option C: Network speed is separate. | Option D: Disk size is storage.'),
('fb79c949-09c7-55f8-8120-490316c7bf91', '53b18d81-ddae-53ed-9b5b-b96684b0ccde', 'Correct: Non-repudiation prevents denial.

Why other options are incorrect: Option B: Availability is separate. | Option C: Anonymity is separate. | Option D: Firewalls should be enabled.'),
('552710b4-6cc9-5517-9104-49f6f6169632', 'fcff3178-3146-5695-9daa-f0df3b7e266d', 'Correct: Splitting duties reduces abuse risk.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Availability is separate. | Option D: Authentication is separate.'),
('f034fc84-0826-5261-b5d0-c89c82364a7b', 'a856e54b-a6e3-5f4a-8578-fd63ce9413fd', 'Correct: Fail-safe defaults deny by default.

Why other options are incorrect: Option B: That is fail-open. | Option C: Defaults exist. | Option D: Passwords should not be shared.'),
('9b8f4f78-3b2a-5c8a-87bd-054596024179', '0ab7f508-c985-5e81-9ef8-c3369b53f368', 'Correct: Simplicity aids assurance.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Controls remain. | Option D: Logging remains.'),
('da67b556-4610-5d1a-9f38-f9f9fb8442ca', '5cfa5f0f-3d1d-5f90-b707-593335b16ebb', 'Correct: WPA2 secures Wi-Fi.

Why other options are incorrect: Option B: CPUs are hardware. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('328fb067-4a12-5906-8b6f-a5788f5b5094', '0228e134-3def-5695-954d-9d52343b58a7', 'Correct: Evil twins impersonate legitimate APs.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('8638836d-4e97-51da-9611-07041e6b6be6', '6c54ab58-7a68-5896-8ad8-ef8c6b09cda3', 'Correct: MDM enforces mobile policies.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('50ee9884-b545-5beb-8903-32c980ba2e98', '41e192f0-58db-53da-93f2-48d1ae3809ff', 'Correct: Pinning limits trusted certs.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('bce8df01-b88d-5f5d-8cf4-5777d9a2b8fc', '19c22154-5b88-5392-ace1-a285aa8f5270', 'Correct: Symmetric uses one shared key.

Why other options are incorrect: Option B: That is asymmetric. | Option C: Keys are used. | Option D: Public keys are asymmetric.'),
('05271a13-a835-5207-a83b-1a6fe29ba745', '400150da-b3c0-5038-8eb8-e7e7aa947d93', 'Correct: Asymmetric uses key pairs.

Why other options are incorrect: Option B: Symmetric uses one key. | Option C: Keys are used. | Option D: Hashes are not encryption.'),
('dbad7386-6e0f-5d96-8617-c49b0eb19711', 'e8a8d985-5b4a-5606-b38f-54933eb6807b', 'Correct: Hashes produce fixed-size digests.

Why other options are incorrect: Option B: Encryption produces ciphertext. | Option C: Packets are networking. | Option D: Registers are hardware.'),
('3407c957-64fe-58d9-9bfb-97ddbe77e017', 'e6136947-2176-549b-b59f-dd507c608ab4', 'Correct: Signatures provide auth and integrity.

Why other options are incorrect: Option B: Confidentiality is encryption. | Option C: Availability is separate. | Option D: Bandwidth is networking.'),
('5cbe7b24-da82-5218-a02b-1ed24c85fd2d', '5c482819-5d55-55ea-8d95-f886b460ef3f', 'Correct: TLS secures communication.

Why other options are incorrect: Option B: Compression is separate. | Option C: Routing is networking. | Option D: Styling is CSS.'),
('9f7f412c-c909-56e9-a56c-e00d61660f2f', '2c126cab-4a07-5ef6-9cb1-6732fee9d595', 'Correct: Salting strengthens password storage.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('bd432e25-6d32-5119-b67e-3bde7dc18da1', '299fa32e-2df4-5f5a-9fd9-3566754ec41d', 'Correct: Responsibility is shared.

Why other options are incorrect: Option B: Customer duties exist. | Option C: Provider duties exist. | Option D: Responsibility exists.'),
('ff4b6dfb-fb28-5ea6-9217-d7679097caf6', '93e3e6ba-67b5-5f54-9557-691e0b24389d', 'Correct: Misconfiguration can expose data.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Availability is separate. | Option D: Authentication is separate.'),
('5769af9b-39f2-5121-9098-6cc90cc6861b', 'dcd00940-38f1-5773-81f2-3f487efbcffc', 'Correct: VM escape compromises isolation.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('11e67250-5384-5baf-af83-3a4739a13539', 'a98a48dd-adbd-5c69-ba81-5596d055a390', 'Correct: Identity controls cloud access.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('1ffdff53-5de9-53f8-9866-2cc209aaa5a8', '5fdd0916-e236-52a7-8b1d-26bece5fbf0a', 'Correct: Firewalls filter traffic.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Email routing is separate.'),
('708f6bc1-eb19-5def-b670-126dba52a874', '8124535f-5c93-57d7-aac4-22c8d1f35e90', 'Correct: VPNs encrypt traffic tunnels.

Why other options are incorrect: Option B: CPU speed is hardware. | Option C: Database size is storage. | Option D: Styling is CSS.'),
('688aebcd-7f59-51bb-9d60-37a27c1066e1', '03d9c39a-237c-5e98-8238-9112824162e8', 'Correct: IDS detects intrusions.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('108602c0-a941-50ce-b480-fc43f441ebb7', 'f2c80f98-91a1-5969-91eb-af3f06c5f7d1', 'Correct: IPS can block threats.

Why other options are incorrect: Option B: Logging is IDS-like. | Option C: Encryption is separate. | Option D: Styling is CSS.'),
('07f344e2-0d01-5029-b7c6-ca9e8d4b542c', '3a428e3f-97b7-595f-832c-039937d38ddb', 'Correct: Segmentation contains breaches.

Why other options are incorrect: Option B: CSS is styling. | Option C: Firewalls remain. | Option D: Routing remains.'),
('a4d48e6e-c6b2-56d2-b7a7-0864d5d929c7', '09e84b25-4cb6-5134-a868-9ee83d2537c8', 'Correct: Forensics handles digital evidence.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('c28a8987-3834-51a7-ac39-8ef820598630', '1d1d3c52-0d07-51a6-8a24-f52f767f58e3', 'Correct: Chain of custody tracks evidence handling.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('6e264846-a26f-5a92-8c2d-3f8f505430a3', 'd1312886-ee4f-5b7e-9767-3427f323d6b9', 'Correct: Imaging copies storage exactly.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('e1fea508-cb50-599b-84e0-c9a343c9e993', '6fc7d399-4b2c-5167-bee2-a4a183489946', 'Correct: Evidence integrity matters legally.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('7e872feb-2d20-50ea-b9ee-4cf5f38af1ca', '5476d338-cd70-5cfb-a94e-64a2ad4cfa30', 'Correct: Hardening reduces exposure.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('a7b17e0f-969f-5433-8db8-96477f502515', '49301924-fc66-514b-a1fa-5d73437e7ffe', 'Correct: Patches address vulnerabilities.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('f76bce04-dcdd-5402-819e-d0ad67de2613', '34053ee7-1c00-5b5e-9ae0-a59179925bf5', 'Correct: MAC enforces central policy.

Why other options are incorrect: Option B: User choices are constrained. | Option C: Passwords are authentication. | Option D: Encryption is separate.'),
('48506554-c707-5002-8e88-7d186161313c', 'cb8cfaf1-6ab2-5b29-bdb5-a3844fc78827', 'Correct: Patches close known holes.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('6a654200-6b27-532c-8262-9719d72ee06a', '6c8f36cf-9eef-58e1-a6ed-0e53b4e37363', 'Correct: IR handles incidents systematically.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('98663671-0a00-529d-92c8-396ec464782d', '56424c17-42fb-58ac-8d7b-2fb49909f6f8', 'Correct: Containment limits damage.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('c2967da4-4cca-5610-8c39-6cf993a07271', 'd8689253-0c1d-5e22-be8a-83c1b2d71b1d', 'Correct: Reviews improve response.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('afb2d8ae-d770-5b9b-8c97-1d63ed25bc06', '7f411f1a-b929-5686-a217-2b1a20d91905', 'Correct: Testing improves preparedness.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('6d414abc-a97a-585f-bf55-e470a7bb6fe4', 'a3f054bd-c65b-5b26-8f30-a0352ddf21fc', 'Correct: Parameterization separates code and data.

Why other options are incorrect: Option B: CSS is styling. | Option C: Fonts are presentation. | Option D: Compression is media.'),
('d7e9c9c2-1211-536a-9f6f-66ad8ee83657', '5598036f-8213-5772-81b6-3a5683e9deb7', 'Correct: XSS injects scripts.

Why other options are incorrect: Option B: Hashing is protective. | Option C: Minification is optimization. | Option D: Compression is optimization.'),
('4be0caa3-6b8e-5523-9484-036ee6f34f7f', '76343898-661f-5202-961b-0c3adb81ef07', 'Correct: Tokens validate request origin.

Why other options are incorrect: Option B: Encryption is TLS. | Option C: Compression is media. | Option D: Styling is CSS.'),
('adc35ec6-256a-52dc-b502-c677e1e8fcd9', 'd260b97f-2ab9-5bbe-98b3-3a6aedd5aafd', 'Correct: Clients are untrusted.

Why other options are incorrect: Option B: Client code is not trusted. | Option C: It runs in the browser. | Option D: Memory is not the issue.'),
('09635fd3-bef2-59a3-be8d-bc1662abaa73', 'd29b6efc-ec77-58e5-847c-2f17aa31280f', 'Correct: Monitoring observes activity.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('cce70d21-3542-5240-bce5-d8581207be5b', '742e1b7d-72a8-5bae-a052-f293937462c2', 'Correct: Logs record events.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('05670c84-aea6-5a37-b587-c3dcf83e2159', '9e95123a-2931-5f87-97e3-6b04911873e5', 'Correct: SIEM correlates events.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('47fa4c5c-2ba9-577e-a9fa-1ffee426d22c', 'b21a7e29-01aa-5f97-a5d5-d1942d170719', 'Correct: Integrity ensures trustworthy logs.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('1596d2b2-a32c-587c-aebf-e51b3db01e52', '6c69f530-a427-5534-908a-035b4ffbcc7e', 'Correct: Ransomware extorts via encryption.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('bafc7fa4-d251-5a41-b62e-69c56c3fab8d', '8b1d1936-d5dd-50ff-9eb2-720f635fdfd7', 'Correct: Trojans masquerade as legitimate.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('31800903-e95b-5f32-b3c2-32821532d9ef', '9ea528af-098c-57b4-8e0d-0ff06b537408', 'Correct: Phishing deceives users.

Why other options are incorrect: Option B: Encryption is TLS. | Option C: DNS is name resolution. | Option D: Compression is media.'),
('eb7359d6-a3e1-5eb9-ad8d-4181932cfb3a', 'dfcfff0a-b367-54d6-b1bc-2d150ac04bc3', 'Correct: Lateral movement widens compromise.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('75f5d486-4913-5528-a4b5-90cf229fcb9c', '57c7c1ed-370a-5169-b976-349d4a45fa3d', 'Correct: Cyber laws address digital legal issues.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('f57735f0-77f9-5b47-bf81-69e260208a5f', 'd2907400-6b5e-5538-b72d-b9b45b44ee30', 'Correct: Ethical hacking is authorized.

Why other options are incorrect: Option B: Authorization is required. | Option C: Theft is illegal. | Option D: Disabling is harmful.'),
('aee823a1-80bc-591b-b7dd-15ab462509ed', 'bc2451f7-23f9-5c98-93fa-1534993b0320', 'Correct: Laws protect personal data.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('5661702c-d3d2-5393-ad4d-55b9c7e4733b', 'd517bcfe-f5ff-51cb-8c50-a6c96e445911', 'Correct: Disclosure protects users.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('1b68384c-fa52-5fcf-9e14-edad9ee14371', '71c708bb-7742-5879-a415-cda6024ef31e', 'Correct: MFA uses multiple factors.

Why other options are incorrect: Option B: Passwords are one factor. | Option C: PINs are one factor. | Option D: Biometrics are one factor.'),
('4845c3d8-50ac-5587-b676-0c40b5af6ad6', 'ba95a8d4-9c07-5fb1-a2b3-cd27654455b5', 'Correct: RBAC uses roles.

Why other options are incorrect: Option B: Random assignment is unsafe. | Option C: Password length is not a role. | Option D: Network speed is separate.'),
('3b2e3d5d-dc1a-53f5-a8b2-e5e38b47f151', 'a77318a5-e609-5d93-bc78-ff06b1a93415', 'Correct: SSO centralizes authentication.

Why other options are incorrect: Option B: Authentication is still required. | Option C: Credentials should not be shared. | Option D: Authentication remains.'),
('430d44e2-a220-5349-95b8-a0189f865515', 'e572e659-36ab-5fa2-af56-71da68faf377', 'Correct: Least privilege limits blast radius.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('3a4c45c7-49de-5ac1-90f3-746dc943a64d', '6a86d91d-c59b-507e-8787-ae9e2e3c111c', 'Correct: Zero trust verifies continuously.

Why other options are incorrect: Option B: Trust is not implicit. | Option C: Authentication remains. | Option D: Firewalls may remain.'),
('0e1b8d85-2d4e-57f6-93d6-cfd851309891', 'd38f2b07-2f19-5c09-bf45-b391d889e46f', 'Correct: AI aids threat detection.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('17296bc8-7c81-5a3a-9da9-89b13d74d2d5', '93bfde61-c261-5185-b91b-f747bf425c43', 'Correct: Sharing improves awareness.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('26050e4b-381f-5e9f-bce6-3fdec0f8ffd5', 'f089a8a1-1d1c-58a8-b032-69404b7a0686', 'Correct: Supply chain attacks scale widely.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('ef3e2dfb-ea6a-5e0d-b447-7b716ec18ede', '32e24356-5989-5528-b026-aadf33eacf4e', 'Correct: Policies define security rules.

Why other options are incorrect: Option B: Firewalls are controls. | Option C: Cables are physical. | Option D: Keys are cryptographic material.'),
('8eb1ed8e-b49c-5ae3-a36e-afc2aae07941', '00aeef41-6402-57a7-900f-c75dadf2f38a', 'Correct: Assets are valuable resources.

Why other options are incorrect: Option B: Malware is a threat. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('8de52e95-dbfa-5ca4-b645-5567369efab1', '0892de48-588f-5358-873a-57535e4a23f3', 'Correct: Exploits leverage vulnerabilities.

Why other options are incorrect: Option B: Policies are rules. | Option C: Cables are physical. | Option D: Passwords are credentials.'),
('311369c2-fdb8-5e1a-a3ac-8efb9ad8ff97', '8929d1ce-47a7-5d48-8e4e-3af7367253a0', 'Correct: Zero-days are unknown and unpatched.

Why other options are incorrect: Option B: Patched flaws are known. | Option C: Firewalls are controls. | Option D: Routes are networking.'),
('60e48acf-8697-5382-9de6-6ff785490fbf', 'c192facc-8137-50bf-8cf7-6216f7ded95f', 'Correct: Risk assessment guides prioritization.

Why other options are incorrect: Option B: CSS is styling. | Option C: Users remain. | Option D: Firewalls remain.'),
('a137420b-da2a-5dc5-bc5c-b5e7498e6e32', '69679482-f9ea-553b-9987-9abeca918fa1', 'Correct: Encoding neutralizes injected content.

Why other options are incorrect: Option B: Speed is unrelated. | Option C: Usability is separate. | Option D: Code size is separate.'),
('42d910a6-7272-5f6f-81c7-4ea60280a472', '1324ef5a-1f41-5be5-98ce-3387a8d24cff', 'Correct: Scanners check dependencies.

Why other options are incorrect: Option B: Colors are CSS. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('e0d0d4b2-a5d3-5a2c-a21a-2e60a76e27af', 'a5ef1c45-74b6-540c-af25-02f0b1916f8c', 'Correct: Reviews find security flaws.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('6f0dd91a-9d0f-5cd1-a647-7a72b4623de6', 'abba67ef-8a64-5a7d-a4fb-398ac3e35c4e', 'Correct: Awareness reduces vulnerabilities.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('6ea999c3-9027-5bbe-a930-e88a0bfa27fb', 'fba0f245-1947-500c-bb2a-e0cff6032f43', 'Correct: Controls reduce risk.

Why other options are incorrect: Option B: Malware is a threat. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('2271994c-5839-5230-8c29-3799e0a71123', 'c16a8395-4b1e-54d4-83cd-99a5bb591a66', 'Correct: Preventive controls stop incidents.

Why other options are incorrect: Option B: Detection is detective. | Option C: Recovery is corrective. | Option D: CSS is styling.'),
('4eb3e283-c99c-518f-b389-7ecf9edb3537', 'c17462bc-d18b-55a5-9f81-df474f404cba', 'Correct: Detective controls identify incidents.

Why other options are incorrect: Option B: Prevention is separate. | Option C: Recovery is separate. | Option D: CSS is styling.'),
('83caf470-9cbe-59ab-95ad-921fff2068d4', '0dafe39b-5832-51dc-9340-4d47a4c29066', 'Correct: Review keeps controls effective.

Why other options are incorrect: Option B: Controls can fail. | Option C: CSS is styling. | Option D: Authentication remains.'),
('13fa3146-e57e-5b45-8dc7-4fb1216dbfad', '31aba437-84b1-5eba-a75b-e15e5be10584', 'Correct: Bluetooth has pairing risks.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('7b371bf2-ab1a-5931-818b-7fc41ffdb9fa', '820ad69f-7a72-5825-908d-bcaea7903469', 'Correct: Rogue APs are unauthorized.

Why other options are incorrect: Option B: Firewalls are controls. | Option C: Passwords are credentials. | Option D: Registers are hardware.'),
('39fa37c3-15c2-55d7-9217-5629d66b4c53', 'ce0a26b6-28ed-5c6e-873c-3943709499f2', 'Correct: Sandboxing isolates apps.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('9c8c32f1-65eb-52d3-b277-0cd1c9664325', '834924bd-8251-5ef9-bd7c-ba859cc63d51', 'Correct: WPA3 improves wireless security.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('89a6fac1-a5e4-5260-b5bc-be4c43dfc09d', '60f977fb-6142-5413-8bc9-b91d2ec66e7c', 'Correct: CAs issue certificates.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('4826c747-32ba-5789-b95a-9db251a09170', '662102ba-2532-55a2-936d-d32c301de1bf', 'Correct: Plaintext is unencrypted.

Why other options are incorrect: Option B: Ciphertext is encrypted. | Option C: Packets are networking. | Option D: Registers are hardware.'),
('745ca793-e3fa-501b-85a9-2c29e169ab9a', '28e8da94-8f3d-5e11-8533-1eb71307e553', 'Correct: Ciphertext is encrypted.

Why other options are incorrect: Option B: Plaintext is unencrypted. | Option C: Packets are networking. | Option D: Registers are hardware.'),
('fa2fa9f1-cb8d-5101-938a-6f4d10120b8b', '062c115d-983c-5b74-a413-236bc17bba5f', 'Correct: Key compromise breaks encryption.

Why other options are incorrect: Option B: Keys are essential. | Option C: CSS is styling. | Option D: Authentication remains.'),
('66c4f76c-7e19-55b8-950d-b4ac693bbc6c', 'ea863398-a228-5be7-9d0e-737e994924f2', 'Correct: CASB enforces cloud policies.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('2ac2743c-f916-5665-a5b7-14c7aedcd273', '7c42b6f0-4a25-56ba-9784-412d4480f068', 'Correct: Containers share the kernel.

Why other options are incorrect: Option B: VMs run separate kernels. | Option C: Containers use memory. | Option D: Containers can be isolated.'),
('e6ae66e2-078d-5de0-b9de-97cb7640818f', 'be25bb1c-f753-5696-ae91-94ce3e4c0653', 'Correct: Encryption at rest protects stored data.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('87f9b6db-b227-5859-99fd-8f8c7d08bfe1', '0051bca4-d65c-5c5b-9108-611a7ca87c55', 'Correct: DMZs isolate external services.

Why other options are incorrect: Option B: Passwords are credentials. | Option C: Registers are hardware. | Option D: CSS rules style.'),
('aad9013d-4b32-5348-b0ef-bcc7f10e786c', '17b1db64-835f-5557-afb4-6bdb7f783dad', 'Correct: NAT translates addresses.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Email routing is separate.'),
('3805b8c3-a105-55ab-bf27-e5bf982b9881', '127d28c8-d2de-533c-884a-3275320f27c9', 'Correct: MITM intercepts communication.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('faaf8d3d-760b-5db6-a9e7-7f5829512ce9', '5323a44d-da77-567f-b13e-a280514fda1e', 'Correct: Egress filtering limits exfiltration.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('266f96b5-5416-5f70-be5d-a66a679bb357', 'e744f85b-6d8b-5cf5-9d36-64cac7d9e14c', 'Correct: Volatile data is lost on power-off.

Why other options are incorrect: Option B: Disks are non-volatile. | Option C: Routes are networking. | Option D: CSS rules style.'),
('b7df9ce7-2225-58b8-8e86-72c935818b64', '423d737f-5aed-5fc2-a99d-b538d7ce847f', 'Correct: Imaging preserves evidence.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('fbb02e19-f0b9-5453-898f-e9b7a79d98dd', 'f548800a-86a2-59a8-86ca-4c1e78aaa1ea', 'Correct: Timelines reconstruct events.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('24bbfaa1-a8a7-5444-9f13-42851b8a6c72', 'f32e9687-c2fe-5ae0-bd87-9c2a5e64fd0f', 'Correct: Rootkits hide in the OS.

Why other options are incorrect: Option B: Firewalls are controls. | Option C: Passwords are credentials. | Option D: CSS rules style.'),
('4b9d9b9c-bd28-5e26-b4c6-bf89e30de02f', '42eb3fcd-2853-57d8-b318-84ce533603e9', 'Correct: DAC lets owners decide.

Why other options are incorrect: Option B: MAC is central. | Option C: Permissions exist. | Option D: CSS is styling.'),
('a528de98-eb9b-581c-b2e4-dcfac0110a8b', '3ae8fbf6-0347-52db-8df9-bcf91d395f37', 'Correct: Whitelisting blocks unapproved apps.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('ac1c090a-f26e-56a2-8797-d9cc97ed4749', '27e2be2d-face-50e1-be5e-373e6e8840e4', 'Correct: Eradication removes root cause.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('1d713769-4753-5f4f-b6bf-210dd8b281e4', '102cb359-4ef1-50e2-a9cd-73f011625cdd', 'Correct: Recovery restores systems.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('26a37bb5-fd59-5f01-a474-a3cee0cc7d56', '22fe263c-c73f-5c68-8d4c-8902a97271ea', 'Correct: Communication supports coordination.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('a92005bf-6281-541f-8d01-cef877063133', '1cb371c5-da96-57f8-97eb-a2ddaf8331fc', 'Correct: HttpOnly and Secure reduce exposure.

Why other options are incorrect: Option B: CSS is styling. | Option C: Cookies should not be public. | Option D: HTML comments are visible.'),
('e198861b-ad14-5e68-b1cd-f17f014d65e2', '29cf16da-722d-5634-a1a9-dd0bb0da1254', 'Correct: Headers enforce browser protections.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('8e161df9-5715-56c8-9921-8ca69fbe8261', '10ca9a4c-0524-527d-bb5e-44e970d792d5', 'Correct: Broken access control is dangerous.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('c7e35631-f364-5463-9ecd-c3a8d46eeae1', '391bb797-9a31-5fd6-9cfd-34ae5bb5d5e7', 'Correct: Alerts flag suspicious events.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('e711bb7c-8e54-559b-b8fa-1581c77db7ef', '48f84ee5-5f94-55c0-b706-947d96c6955f', 'Correct: Retention defines log lifespan.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('fb842274-d62c-5cca-af7a-9588059c1c3b', '4d94d9b5-4cfc-5860-9359-0ef5f0738f28', 'Correct: Tuning improves signal quality.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('85dcd62b-0f58-5643-89d5-baa8fcc61d4d', '889f5b13-77ad-5e1b-9ef8-6137df8fc1a1', 'Correct: Worms self-propagate.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('31b4a1dc-7cbf-5005-af42-e4231f708c5f', 'eb9ed0ff-1a54-533c-8b57-dbc3951f84cb', 'Correct: Botnets are compromised device networks.

Why other options are incorrect: Option B: Firewalls are controls. | Option C: Passwords are credentials. | Option D: CSS rules style.'),
('2ba26538-64e2-5366-ac67-1fc18aeb0f1c', '7af5863c-4983-5a76-949f-661e8db6e99a', 'Correct: Behavioral detection catches variants.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('851df979-2013-564c-ad3b-aaeef05a271c', '3410fa6f-7fca-5862-9111-82cc5a647b8f', 'Correct: Policies explain data use.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('72f0be20-c240-5bde-b316-283c97204b88', '7e3a8068-199b-5b2f-a4ad-71cf3b8098b7', 'Correct: IP laws protect creations.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('3f1633f9-8b5b-5537-827f-819f79fe8193', '146334c6-5b5e-5449-a34f-0146002df804', 'Correct: Ethics guide responsible conduct.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('77f3fa55-d479-5b6d-a3f2-fac2110ce6b0', '7caa323c-c185-5cde-892e-9af5ee9c69fe', 'Correct: Biometrics use physical traits.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('b202d2ce-60dc-5eb1-b3b7-77cd4b2bdf36', 'd5a64e68-8784-591e-9bdd-fa702e85c2bb', 'Correct: ABAC uses attributes.

Why other options are incorrect: Option B: Roles are RBAC. | Option C: Passwords are authentication. | Option D: Encryption is separate.'),
('4a0b6943-6cfa-593c-8d21-fe2f8523b071', 'cc5d99eb-ee26-50b5-a513-e6f674d891ed', 'Correct: Privileged accounts are high-risk.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('93d9527d-70d4-5ed9-a689-b1e63ffc20c5', '962db0ba-111d-51cf-8f48-fa92c5a7beda', 'Correct: Cloud-native security protects cloud apps.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('9fb70d5d-f08e-5aa8-a4cb-d8090af3eabf', 'dbda8896-52db-5ef0-8380-a7e7d5404506', 'Correct: XDR correlates across layers.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('328be0d3-d238-5b5f-b2e0-a013ade15fbb', '2191c801-7fd0-5488-a64e-311126cb7eef', 'Correct: Quantum threats motivate new crypto.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('69886721-7f64-509a-a541-75443cd2bd6c', '8b7085fe-ecd2-556f-a7a6-7d47e320296b', 'Correct: Incidents compromise security.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('644f5fa9-d913-589a-8f28-67b6865266aa', '7fa9f788-63de-5bc7-bf8c-fc4f56584e14', 'Correct: Training reduces human error.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Network speed is separate. | Option D: CPU usage is hardware.'),
('8b81b586-7cff-53cf-8667-e512657081a7', '891c012e-a5e0-55d6-be6f-e4feb6c08f23', 'Correct: Software should run minimally privileged.

Why other options are incorrect: Option B: Admin always is risky. | Option C: Authentication remains. | Option D: Credentials should not be shared.'),
('b618e1be-517c-521a-97f0-25c238a35e7f', '9c8cea6a-354a-56c5-9edf-be8e1aa841d8', 'Correct: Corrective controls restore systems.

Why other options are incorrect: Option B: Prevention is separate. | Option C: Detection is separate. | Option D: CSS is styling.'),
('62550533-ff39-5f3b-a240-d6854def19ad', '4538edaa-3c77-519c-9ae4-505d15b2e0b9', 'Correct: SIM swapping hijacks numbers.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('9421b4bd-cdb4-57fb-961b-6f1c0aea95db', 'cd398b15-67db-5afe-92f1-4fed344a5f4f', 'Correct: PFS protects past sessions.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('efdc0bad-9162-5871-8c08-a61e64670d1f', 'ec67c948-e524-50e7-a254-884d8a2633e6', 'Correct: Multi-tenancy shares infrastructure.

Why other options are incorrect: Option B: Multiple customers exist. | Option C: Isolation is needed. | Option D: Encryption remains.'),
('3efca358-6494-562a-83e1-eff355db8132', '2efac690-7d9e-556f-933b-67ea9775e23e', 'Correct: Proxies mediate requests.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Email routing is separate.'),
('bdedfcd6-7241-5e35-a938-4044ba44b8ff', 'cbb4b740-20a9-5f44-90e2-a6d6da04d482', 'Correct: Hashes verify integrity.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('1e3bdb3f-a875-5d78-854e-b5043c180cf2', '153dfbb8-0989-5936-bb5f-05da5b6f112c', 'Correct: Secure boot verifies components.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('54d3e77b-cfd1-5b93-89f5-411485c50406', 'fe641e7a-07fe-5711-abed-cb3df50d05e1', 'Correct: Preparation builds readiness.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('44b84551-7968-53f8-a6f2-13ca02dd35a3', 'f5fa28e1-838b-528c-969c-75c674e70df7', 'Correct: Access control flaws enable unauthorized access.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('274515fa-d4ea-5ee1-9beb-2ff3f445cb10', '95f20c1f-c9f6-5af4-9453-fb05caec717c', 'Correct: Continuous monitoring detects issues.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('be39e7c7-ad8d-5a4a-b4b1-de2c7403be98', '77f3b40e-6c08-5b43-8b28-56b252c06038', 'Correct: Spyware collects data secretly.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('2462e66e-64d6-5429-bc97-d78b6151701f', '41b82eed-818f-54cb-aaaf-9aa092e2911c', 'Correct: Compliance follows laws.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('7b8f068f-ec4a-5415-b760-d86564ff6d82', '7a781701-cc68-566e-8478-7dc5113ad6fe', 'Correct: Managers store strong passwords.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('d518b669-bfaa-544e-b393-8133efe3c618', '23b52b29-827c-5751-82d4-fe71c05a0db1', 'Correct: Deception uses decoys.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('ec25010e-6364-5c4b-963a-bb7f601c4494', '503ec3f3-dc05-5eaf-a82f-fc7e6106b6d3', 'Correct: Threat actors may cause harm.

Why other options are incorrect: Option B: Firewalls are controls. | Option C: CSS rules style. | Option D: Cables are physical.'),
('2c3afab8-61ad-52ee-8aa4-d99cc11f5b4c', '90cc7d6b-f747-500e-ba22-94c44b58ef6a', 'Correct: Security requirements are defined early.

Why other options are incorrect: Option B: They matter. | Option C: Late addition is costly. | Option D: Encryption is separate.'),
('cbf5ab7d-66ed-52c3-b517-5df6bc2b402c', '652942ed-1172-5ee3-aab7-5b7bc818b978', 'Correct: Baselines define minimum controls.

Why other options are incorrect: Option B: Malware is a threat. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('98d9e6f2-f362-584b-b6ba-a8e57eeddb0b', '9ae1960b-cf03-5bc3-a54e-8e7c8ffce119', 'Correct: Jailbreaking weakens security.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('67fed912-2adf-54ff-a8d8-6ad019910345', '4bdc06a8-fb8b-5e20-89bb-14672eaef97b', 'Correct: Key exchange establishes keys.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('5b39b6cd-a0da-5e2f-ae08-cd20d7c03995', 'b5fe036d-00cc-5802-8852-2742008e38bc', 'Correct: Federation shares identities.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('a8a6badd-9bae-5a86-a23a-c6863231c2ad', 'fa208e9f-e824-5eeb-a805-60d29c380162', 'Correct: Honeypots are decoys.

Why other options are incorrect: Option B: Firewalls are controls. | Option C: Passwords are credentials. | Option D: CSS rules style.'),
('2fe20016-d2e6-5ea7-906e-8aff155c2be8', '46be26ca-e76f-5c27-ad6a-6ccf776b00f4', 'Correct: Tools must be validated.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('d4dfe08c-2534-5ed3-a4af-0da9170ee38a', 'd548cad5-e613-5d35-b937-82fe13e4b28c', 'Correct: UAC limits privileged operations.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('d6616cdf-be77-575c-9b1c-403530cf0f9d', '54963429-5efe-5af7-aabb-3be0af3c8fab', 'Correct: IR teams handle incidents.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('840e6e84-0298-592b-9994-62ae47140fa8', '017eadc3-215d-5b1d-99fa-e4a0d0940ac4', 'Correct: WAFs filter HTTP traffic.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Email routing is separate.'),
('02561eeb-d8cb-5915-b737-cfaafa35c287', 'e7272edf-c182-5b20-a970-3510245a45ad', 'Correct: Audit trails record activities.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('e58e3ae8-4fca-5a6a-9982-6851b5c47147', '6341ca84-941e-5471-9da4-e023cc706e83', 'Correct: Social engineering exploits trust.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('8cefc819-90e3-5912-885e-a473b7360ef6', '7945cb90-f205-550b-b212-59525298ceef', 'Correct: Frameworks guide security.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('da80a26e-27f3-5882-b949-18b5a3fd9fcf', '088d5f74-5478-54dd-b8ce-6ea1f8ee3d05', 'Correct: Lockout limits guessing.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('b194065d-ebdb-5b60-90cc-4dd62d02cac2', 'fe616550-36e1-57d9-b351-bad14a6f42c8', 'Correct: SASE combines networking and security.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Email routing is separate.'),
('dfbddb84-55f9-5f32-bdea-657b9f096c47', '3ee298e9-7824-5d85-bf54-dc6aff331154', 'Correct: ISMS frameworks structure security management.

Why other options are incorrect: Option B: Malware is a threat. | Option C: Cables are physical. | Option D: Registers are hardware.'),
('d478ef9a-6bce-59e8-af35-553fa9040efd', '8e6890d9-d716-5136-8e59-010951fc7984', 'Correct: BIA identifies critical functions.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('14e1a3ef-3bf5-534c-8cce-ff3a116fbf98', 'e6b76591-9179-5730-9226-5c644be14d66', 'Correct: Governance aligns security and business.

Why other options are incorrect: Option B: CSS is styling. | Option C: Users remain. | Option D: Firewalls remain.'),
('bca80239-aebe-508f-87a2-7992ab35697c', '74afcabe-6467-5f0b-8f19-ab3dba717000', 'Correct: SBOM lists components.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('b89e2e12-04a9-5ca9-bc77-8028f9511f2e', '5849a9a7-b2be-5c43-a71b-52c0716ef755', 'Correct: Fuzzing finds input-related flaws.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('efa26963-5fae-51a5-84e7-fe3ae9fa2724', '74089bdf-3b87-5c24-8ea3-ca8b1527f52c', 'Correct: Secure configs reduce exposure.

Why other options are incorrect: Option B: Defaults can be insecure. | Option C: Config matters. | Option D: Encryption remains.'),
('804b8bde-c55e-5095-b2fa-e9e3054e5b7d', '0f87d9ed-8ed0-5eed-8259-502f7bd6203d', 'Correct: Threat modeling identifies threats.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('a30bc4ee-6617-555e-a97a-526bf548358d', '0da60c0d-7b5b-5c60-b4b3-cb07466bfc77', 'Correct: Usable controls are effective.

Why other options are incorrect: Option B: Usability is key. | Option C: Users remain. | Option D: Encryption remains.'),
('a34b0145-af42-5113-a44e-dde28ef830e6', 'af363689-617c-523c-b365-a2f599222c66', 'Correct: Shared mechanisms increase risk.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('1bd7b863-7172-5fb0-86ac-dada55b24095', '02e616e3-8252-59b9-867e-4591fd4a5a16', 'Correct: Deauth attacks disconnect clients.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('773f2950-55d0-5bd8-a91a-8660b1550aef', '1d5fffd1-0714-57d4-86e3-18be36de9f11', 'Correct: Vetting assesses app risk.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('06278b7b-fbfa-57e9-b0d4-1bf4c63a2525', 'd51fa03d-848c-51ed-9e12-e9f690ae6947', 'Correct: Segmentation contains IoT risks.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('d4a2005a-fb60-5561-8964-efe842642179', 'e52ee1c3-9dc7-5102-9766-cb8c1f5adda4', 'Correct: Nonces prevent replay.

Why other options are incorrect: Option B: Passwords are credentials. | Option C: CSS rules style. | Option D: Routes are networking.'),
('fcc9f1f4-3c43-5a0f-aba1-32c54f58005d', 'c08de1ce-a18d-5854-98a8-239c35429dd6', 'Correct: HMAC provides authentication.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('59127725-469a-5c0f-99e3-c7b6bb69cfd7', 'c4ec1436-0555-55bc-9e60-555af9a7cb10', 'Correct: PFS protects past sessions.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('4fc5ac52-da0c-528d-805c-d1bac2cacc04', '8790baac-1ff6-54ca-9565-ed61779a1785', 'Correct: CWPP secures workloads.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('5f3082c2-735a-5925-a283-29f764021e1e', 'b7f1193c-7e09-5325-9ee4-dc4ed8165d41', 'Correct: Hypervisors manage VMs.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('fe5debb7-83e6-5e36-b479-1a808a47fd92', '52272483-6c6c-5461-a1ee-54ab7e7d1f3a', 'Correct: Central logs improve visibility.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('217faa43-0259-5c1f-8721-54454c7cebf9', 'b1e8d7b6-320b-5d4a-b5d7-4cbabf3fb489', 'Correct: Sniffers capture traffic.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Email routing is separate.'),
('d850dc3e-b2dc-54f1-bbdb-5e2a1b0a9fd2', 'b31920dc-a832-58d6-aa3c-5c51a0b71031', 'Correct: DDoS mitigation filters attacks.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Email routing is separate.'),
('cb1b86b1-9e73-5e20-acfa-c5a8d4a4c8db', '71fca68e-0e28-5907-b1fa-bfc68123c772', 'Correct: DNSSEC protects DNS integrity.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('aaa7d9e8-48bf-5f3c-81c2-e0bed54e50c9', '6577391a-e46a-57e3-9f53-5e57e02bed3d', 'Correct: Readiness supports investigations.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('75838659-edce-5fa6-b532-1af3d67b41d0', 'f9ba2d69-1bd7-54ff-b966-ed59cf12048a', 'Correct: Memory holds volatile evidence.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('2be47e35-c5c0-5a5c-92f2-fc5a585c40cf', '80085d6c-9a32-593f-a704-87435a281934', 'Correct: Anti-forensics hinders investigations.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('4d52c7f7-14c9-59cf-960d-1308a787c67f', 'b6e490a1-e3f7-522e-909e-65299b90443c', 'Correct: Escalation gains extra access.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('29086743-db62-5f08-9861-e5a6b5bb4581', '47ee72d3-fd97-5399-95d1-b6cec36c5287', 'Correct: FIM detects changes.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('7111155b-73a9-5619-b39a-a34c3f2b8058', '39511e7a-aad0-5d4d-9c9f-7025b690194a', 'Correct: Fewer packages reduce risk.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.')
ON CONFLICT (question_id) DO UPDATE SET
  correct_option_id = EXCLUDED.correct_option_id,
  curated_explanation = EXCLUDED.curated_explanation;

INSERT INTO question_answer_keys (question_id, correct_option_id, curated_explanation)
VALUES
('82339913-0f11-5ed7-8e95-607075a3faf8', '4a596174-7682-5df8-847f-841da15c1238', 'Correct: Classification guides priority.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('9c20e70f-fdcc-500b-9935-f1d9d86c5dae', '5222543e-75b3-5c96-9ec0-25a66235134c', 'Correct: Preservation supports investigations.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('df93865a-a4e9-5d6b-a26b-5fba1b300593', 'cd1a85d5-799d-5df7-a598-1da910b99a97', 'Correct: Role clarity improves response.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('37949e56-d718-50e0-a699-ea23c4c03679', 'f3ce9f1d-3644-50cf-a0f6-c68a8f6353e1', 'Correct: IDOR exposes resources.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('e5be6256-8a6c-5e27-a91e-90ccd340618c', '991c313a-b44c-589b-be51-6fd4e418175c', 'Correct: CSP limits script sources.

Why other options are incorrect: Option B: SQLi is server-side. | Option C: Rendering speed is separate. | Option D: Compression is media.'),
('6fe360fe-98bd-5175-8b54-66a4b4dc01bd', '26ec54d4-25bf-5a32-b2d5-767bdb187f6c', 'Correct: Servers must enforce authorization.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('9fb915ef-585b-5ea5-a170-7967940e7b73', 'e4c8ff91-c54d-53f0-ae12-c183372ef449', 'Correct: EDR monitors endpoint threats.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('b379455e-f948-506b-9268-f3c6858360bd', '2c50a1f4-15cf-5c58-9c43-5a87972deab3', 'Correct: Baselines define normal behavior.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('b95d8a09-032c-58ac-988f-d68b3460728e', '539feba5-1a70-5958-a637-85c7a034a420', 'Correct: Timestamps support correlation.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('f31920d3-f3d6-52b8-87ef-3a1251adbef6', '053a94f4-626d-5bd4-bfbe-efaf4e450f6b', 'Correct: Keyloggers record keystrokes.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('c4028f3d-46a7-58f5-b2b2-9f120bd8d034', 'f4c229c4-8d6f-53d3-bcbc-3ddebb5d7424', 'Correct: Drive-by downloads exploit visits.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('b1bc741b-ad07-5501-b992-0a1d115da6e4', '32e2148b-0af2-5260-b3aa-a6a216fe19c1', 'Correct: Sandboxes contain execution.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('cccd092f-2121-5839-9af4-2edc5091823e', 'e9136b39-166c-5697-a5c0-f77e69a23854', 'Correct: ToS defines allowed use.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('02ef25ee-0b87-5056-b4cd-17440ac6fd14', 'ad61585c-3a29-5983-9c1e-e9b8264b4da2', 'Correct: Breach notification laws require reporting.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('7a0fa688-f62b-51ee-a368-f9277cf78158', '314161fb-cfb1-5be3-8820-fd61f21abefb', 'Correct: Cross-border attacks complicate law.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('515bb46a-d803-5ace-a861-5dc7b757d500', '81f59063-2f54-52ed-8ed8-bc612b3808f7', 'Correct: FIDO2 supports passwordless auth.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('cfa68bd0-8e9c-5873-9ec2-e1aecb868eed', '3ec3d956-3971-5507-95bc-a27e2a08fa42', 'Correct: JIT grants temporary access.

Why other options are incorrect: Option B: Permanent access is risky. | Option C: Authentication remains. | Option D: Credentials should not be shared.'),
('c50e86f1-3e61-5ad5-93f7-f1e6b90defdf', '99f72ec3-5397-5edb-9df7-5eb6fb57e8b6', 'Correct: Reviews reduce excess access.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('eb8fdc83-0bdd-54ea-b760-16387a34c284', 'c7595380-caf6-5254-8cea-69e288e2a2bc', 'Correct: SOAR automates operations.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('ccce99a9-ec09-56aa-bc3b-ee45a90c0bfd', '698ffa49-2126-5f6c-aa53-8b3a7340d7b0', 'Correct: Confidential computing protects data in use.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('034472f3-e993-59cd-b9a8-b004c13fb00b', 'd8205ad4-097f-5005-b518-497a2e3677d9', 'Correct: AI introduces security risks.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('6a520814-1522-5352-ac08-d8fed75bbdc7', '5e3a52fe-0664-5d23-9861-441dbdb8d365', 'Correct: Metrics measure effectiveness.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('7ad4b7c3-cddf-5ed6-b621-6f6cf4782ce7', '69260116-2a6c-518c-8ed8-414a17df1f74', 'Correct: Secure defaults protect users.

Why other options are incorrect: Option B: Defaults may be unsafe. | Option C: Users may not change them. | Option D: Encryption remains.'),
('5ba2bbb8-655c-58ec-b20a-4bb8fea82d6d', 'cf9ec856-abcf-5981-b286-9aff47118712', 'Correct: Open design avoids reliance on secrecy.

Why other options are incorrect: Option B: Secrecy is not required. | Option C: Passwords should not be shared. | Option D: Encryption remains.'),
('de9ed0a6-c617-5bc8-a891-8ffcd7fb2ed4', '5b775524-37f5-5984-8ab1-56e49775bc78', 'Correct: Device encryption protects data at rest.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('3e7d4a31-10e5-53f0-962e-951c890590bf', '2eea8409-6baa-5f53-b5d6-bd462885ab64', 'Correct: Certificates bind identity and key.

Why other options are incorrect: Option B: Passwords are separate. | Option C: CSS rules style. | Option D: Routes are networking.'),
('45b92d16-359d-55ca-a9d2-196c264733c9', '5847c072-b62f-573d-a4da-f38bbdddaaa6', 'Correct: CSPM detects misconfigurations.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('5633b763-195f-5a94-8bc4-e3f3ba956dba', '2331309f-f8d8-5bf3-9ae1-6507a0eb3b8d', 'Correct: Zero trust verifies all access.

Why other options are incorrect: Option B: Trust is not implicit. | Option C: Encryption remains. | Option D: Passwords should not be shared.'),
('6dd25d97-d978-59eb-84c2-2be95b5f6486', '0b51b8cc-5518-5db2-8e55-f6002fd700a1', 'Correct: Reports must be clear.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('856335ed-e17a-5473-8538-9abcb8a0de67', 'dd13c146-a4ee-5f4b-b2f7-0610c921b14b', 'Correct: Kernel attacks control the system.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('025765fd-58de-5c82-95ef-156827c76b35', 'ffd4d707-e734-5a96-97a4-3d1048f6e6d5', 'Correct: Playbooks guide response.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('44278bdf-7934-5760-98a6-916cfa357f9b', 'd9c220cb-5fbf-5a8d-87e2-49bf034dbe29', 'Correct: Secure flag protects cookies.

Why other options are incorrect: Option B: Flags are needed. | Option C: Cookies should not be public. | Option D: HTML comments are visible.'),
('1d53ba28-ff40-5e87-9750-355280fea680', '112b4415-4346-5905-b8d7-52d3ceb7b805', 'Correct: Threat hunting is proactive.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('aba5d5a4-b7b7-5d49-9e62-e099a14482a8', '06da200f-4af9-5228-bc29-efdebc29c01d', 'Correct: Supply chain attacks target trusted parties.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('97d168dd-6e53-5d3b-bddb-7a30516d9856', '8045b799-bdb1-54c0-b8d6-d9257266a860', 'Correct: AUPs define permitted use.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('6e2d7f68-ea5e-5f57-a39c-bf405405defe', 'ab300ad7-41fc-5d02-80c8-9bc38f660042', 'Correct: Credential stuffing reuses stolen creds.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('e95a020d-4052-5de3-8219-cf4ebb45c3a4', '56494aae-c8cb-5aed-93e9-971a67ba1511', 'Correct: It builds security into platforms.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('db54fa2a-b55b-523b-a028-76b60c0d9d5d', 'd0275ebe-7191-5724-ac79-ddec77d3d722', 'Correct: Frameworks structure practices.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('1f98967c-f12f-5ad3-9b8a-848dec37a0e7', 'b1aa5eb3-67c4-5b55-a982-78996495df71', 'Correct: Signing verifies authenticity.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('f6485a26-58b5-5ba4-a4f3-811afe11d94b', 'ae49eab4-942f-5328-a42b-f363e94311cb', 'Correct: Gaps are missing controls.

Why other options are incorrect: Option B: Malware is a threat. | Option C: CSS rules style. | Option D: Routes are networking.'),
('8fe9e681-4587-59a4-9d4a-7b0c2c6ffdf6', '36a8ef36-f842-5ea8-94b1-dbd914fe69bf', 'Correct: Permissions control resource access.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('8c89bdd5-dfbd-5070-9977-e63a1e24237d', '1ddf05ad-0773-5d81-bdc2-6a4fa0fdbda6', 'Correct: Encryption hides data.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('66676183-7024-50e3-ac7c-b932722d626e', '167e0959-3fd4-5d0d-a409-00678e395d11', 'Correct: KMS manages keys.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('1ead3240-99e9-5921-b5c9-1503a800787a', '97fe662c-d284-5d9a-ad7e-7bc29e418bc0', 'Correct: NAC enforces access policies.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('1ea5cef7-7b19-53e5-8623-59ff3bbfb16e', '0c445330-f278-5084-9b61-2216dd591ec4', 'Correct: Artifacts are traces.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('c6fe93ce-2e29-5733-95c6-a8cb8d96e315', '15fff7c8-8775-5d04-a022-891d9ca2ef26', 'Correct: Hardening reduces attack surface.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Network speed is separate. | Option D: CPU usage is hardware.'),
('2a17ddb1-ea4e-515b-b606-86fc5e988852', 'ad241d37-a2a5-57ad-ae43-eb40041902f9', 'Correct: Tabletops test readiness.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('51626d4f-357e-56dd-8a8b-2141292e863c', '5d32a59f-974e-54d0-9a4a-296bf3dff85d', 'Correct: SSRF abuses server requests.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('2621c77a-0f37-575d-be4e-531870581385', '70977589-067d-5f9f-8090-a482a896171b', 'Correct: Dashboards visualize posture.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('cd980714-4804-5bb6-be6c-bdcd8cdcdcb1', '11c18177-4083-5be6-9bca-30ac7d76925f', 'Correct: Pharming redirects to malicious sites.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('ec7f4110-e5f1-5c04-8a35-af4824e4c95c', '329ff718-55e7-5d99-89f9-76f34e468571', 'Correct: Protections encourage reporting.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('28e36a0c-7fec-5f12-91d3-8bb23744f555', '06a78574-2aa5-518b-b437-83062d8dc0c2', 'Correct: Timeouts limit exposure.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('c815d3c6-84a2-54b2-8139-b9577ad3849c', 'bcf3903f-4689-5d26-b826-c6f41c2a7876', 'Correct: Resilience maintains operations.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('07437338-b497-543e-811d-3b3c50193337', '26183da5-2ab4-57ef-affe-cc7cb7cb3e50', 'Correct: Awareness programs improve threat recognition.

Why other options are incorrect: Option B: CSS is styling. | Option C: CPUs are hardware. | Option D: Routing is networking.'),
('84f833ac-f164-5a90-9f75-87c20e0f6d65', '15e63bcd-14af-53b4-86bf-6a801dc0e9d8', 'Correct: Accurate timely reporting is essential.

Why other options are incorrect: Option B: Delay and vagueness hinder response. | Option C: Encryption is separate. | Option D: Styling is CSS.'),
('4e4a046e-b95a-5e4c-899a-36cb1047eb3e', '33bc9a7d-fdc1-539a-8162-98c0f04bf1c8', 'Correct: Audits verify compliance.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('ec5b75e5-500d-5c10-8a7a-a39bf1816c3d', '9cab847b-f5fe-5d86-9206-f43ce6a12390', 'Correct: Static analysis examines code.

Why other options are incorrect: Option B: Routes are networking. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('ec081542-634f-59b0-9056-7027bc6ea10a', 'cfad30a9-5f82-585a-a09a-2b91d12e58df', 'Correct: Dynamic analysis runs the software.

Why other options are incorrect: Option B: Source code is static analysis. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('19d33f68-36b3-54c9-99dd-cb95fd5670aa', 'a9f3c849-1fe4-5609-8c1f-285009c675b4', 'Correct: Policies guide vulnerability reporting.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS rules style. | Option D: Routes are networking.'),
('334d930b-dabf-505c-8aaf-a43062ad0c92', '1bfda647-8bb1-55bd-8886-37aa2e64fba3', 'Correct: Threat models document threats.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('23e2b606-8966-5573-9108-e37b4bc0c17f', 'c947c0e3-7adf-5c18-b347-7d0d25ced2e6', 'Correct: Baselines define required controls.

Why other options are incorrect: Option B: Malware is a threat. | Option C: CSS rules style. | Option D: Routes are networking.'),
('1efa734c-bb87-5edf-a6b9-d7dc2786ee33', '6e4ee0ef-1771-5512-b1be-06ec2b9c7805', 'Correct: Compensating controls provide alternatives.

Why other options are incorrect: Option B: Encryption remains. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('92741d70-4188-5671-8e00-c66aedc402c1', 'be97831b-915f-5ce7-965d-661c8a4714b2', 'Correct: Captive portals authenticate users.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('8b64e70f-50ab-5c66-a91b-fa5d955d8d87', 'ba9471c8-d9cc-5b79-bacd-31405d3183ca', 'Correct: MAC filtering offers limited control.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS is styling. | Option D: Routing is networking.'),
('73388b3a-e050-5429-86b2-3893209b962c', 'bd942835-0390-5f5b-be20-f7cc43280183', 'Correct: Strong passwords and WPA2/WPA3 secure hotspots.

Why other options are incorrect: Option B: No password is unsafe. | Option C: Public sharing is unsafe. | Option D: Default settings are insecure.'),
('b3f3bfb0-d89e-5b8b-8c53-6ab31286157a', 'f13cf819-bd40-54cc-9a7f-75dd51a4575c', 'Correct: Salts are random data added to hashes.

Why other options are incorrect: Option B: Keys are separate. | Option C: CSS rules style. | Option D: Routes are networking.'),
('bb7da4b1-7ff9-5127-8bf9-c7594b54b0ba', 'a304d5d9-5a3d-5281-9ccf-df770d7a63e4', 'Correct: Keystreams are used in stream ciphers.

Why other options are incorrect: Option B: Block ciphers differ. | Option C: Hashing differs. | Option D: Routing is networking.'),
('c7aa474b-e047-5bb1-b4ab-7d923ac140cd', 'dacaa16c-112e-50ea-87f2-5ac54cdcf31a', 'Correct: Block ciphers process fixed-size blocks.

Why other options are incorrect: Option B: Stream ciphers use variable streams. | Option C: CSS rules style. | Option D: Routes are networking.'),
('ecb1787f-47aa-5348-9d20-6eca61b18822', '1f2edf06-45c3-5ef2-bd5b-aaa7c94b182f', 'Correct: Regions/zones improve resilience.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Email routing is separate.'),
('e18f473e-a2e3-58cb-a063-111a6241e59d', '5db4b0dc-1812-5cbe-9e77-1e79ebb2fd78', 'Correct: IAM policies define access.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('0cbcddd9-960e-50ae-8323-0900fc9791a2', '5c03cfe4-9232-51ba-b92a-98b679101529', 'Correct: Secret management secures credentials.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('f4dbf8c9-1f32-5c8f-b656-30c9bb9feb2f', '76a77305-8265-5acd-b6db-65847e9b2ebb', 'Correct: Stateful firewalls track connections.

Why other options are incorrect: Option B: IPs alone are stateless. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('bdb7ea25-d632-57e2-af2b-6be07ad96e2c', '0e9ec14e-b4ef-56d8-ad43-c946678864db', 'Correct: TLS inspection decrypts for inspection.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Email routing is separate.'),
('2dccf848-3e56-505e-a4d3-144a26f94a1f', '58032db5-2107-5c96-9946-a37d86988ddd', 'Correct: WAFs protect web apps.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Email routing is separate.'),
('92665a8b-852c-5ea2-a59e-5c668099ba3b', 'e141a3a5-0a8b-587c-b6b6-d8c0ebecd43e', 'Correct: Soundness preserves evidence.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('730f7b6d-0f71-5dc4-a772-006eef40efbd', 'b451db57-032c-59d9-b286-8b68631cc547', 'Correct: Reports include findings and methods.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('c9a6557d-8e3d-5612-818d-34a55de76766', '8b40ff84-9311-5384-a4ec-fbf72f15667b', 'Correct: Imaging captures all data.

Why other options are incorrect: Option B: Visible files alone are incomplete. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('b9efa1ff-7261-5a02-90ef-745fc4bd0cf6', '279b529e-f726-577d-a5f0-679f59fee62b', 'Correct: Sandboxes limit process access.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('6198e194-e1f8-51a3-b19d-b64ef79799f3', '205d937e-150d-52ab-b782-d0d2d6f083f9', 'Correct: ASLR randomizes memory layout.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('399822e6-4020-54ce-82c9-8a29e4f31f4c', '0763cb7d-d1e7-5bbc-944a-397f8655ac6f', 'Correct: DEP blocks code execution in data pages.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('772dc383-4a19-5d73-bb62-06cc770f396c', '2bf68a93-88c7-543f-b88a-7eece0c2e37d', 'Correct: Severity guides prioritization.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('7016b431-7d36-50af-be50-1432475872bb', 'd33ac6ce-a50b-557c-b7cd-cbd30061272e', 'Correct: Escalation defines notification paths.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('b7c0c7b1-a1a3-52f0-8671-f15ab0617449', 'b9b37322-a479-518f-b5fd-67b956813497', 'Correct: Communication plans coordinate messaging.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('55984ee2-7609-5572-a260-7481d82ae23a', 'dab8fb18-3ad3-58a2-a016-d5f1690cd909', 'Correct: CSRF abuses authenticated sessions.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('0c56558b-61b6-5163-b441-6c59b8d395f5', 'd4baa000-0ab6-50d8-aedf-650d37d681e4', 'Correct: HTTPS and rate limiting secure logins.

Why other options are incorrect: Option B: Plaintext is unsafe. | Option C: Validation is needed. | Option D: Sharing is unsafe.'),
('4f562fea-ce1a-50d3-9219-0e21ebc41bf1', 'd5b4a8e5-53fb-5f62-b02e-472e37b9873b', 'Correct: HttpOnly blocks JavaScript access.

Why other options are incorrect: Option B: Server accesses cookies. | Option C: Browser stores cookies. | Option D: HTTPS is transport.'),
('67807aca-3930-5b6d-bfef-f2dddeca878c', '1802d003-b832-518d-af9f-9cceb5b9557b', 'Correct: SOCs monitor and respond.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('e3b7849b-33cf-581d-8885-b5f437428e47', '4682d8d2-1c37-5e1c-994b-acc08e329139', 'Correct: False positives are non-threats.

Why other options are incorrect: Option B: Real threats are true positives. | Option C: CSS rules style. | Option D: Routes are networking.'),
('adbf6d08-b65f-5a58-a8c3-fed28ab37950', '879061b6-0093-58dd-b6ca-3c81f225f7ca', 'Correct: Correlation finds cross-source patterns.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('dbd5478e-4e07-53da-86c8-ecaea03ec07a', '74d7bf3b-bf11-5268-bdae-4388ceca0844', 'Correct: Zero-days target unknown flaws.

Why other options are incorrect: Option B: Patched systems are known. | Option C: CSS rules style. | Option D: Routes are networking.'),
('6ffbf2f9-3ad1-5247-8875-eacfe64af085', 'e9ae4642-e876-5eda-ad9e-754c1de01b21', 'Correct: Watering holes target frequented sites.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('12593726-c4f0-5358-8030-c87405dab55f', '68ea2338-9a62-50e7-ac6d-e854504b244d', 'Correct: Backdoors provide unauthorized access.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('29c5ccf5-9e16-5862-bf31-10ab2522dde2', '453fc0e8-7aee-536a-8c6e-36a9c33944ca', 'Correct: Notifications inform affected parties.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('12a8ed7c-d0e8-5db8-a56a-8d0bd91f3fdd', '68856132-885a-5fb6-b329-3f15e535126b', 'Correct: Copyright protects creative works.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('8113ae11-dd45-52ad-866d-6596a6aa1a63', 'e87b3da9-89cd-5831-a638-b2ba1431a667', 'Correct: NDAs protect confidential info.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('aa403c72-b742-5405-bd04-b386ef5ddeef', '61dde44e-0809-5711-8a93-f826dfe09364', 'Correct: Smart cards provide strong auth.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('ef9e7262-0ae5-5684-87aa-0cf5ee3d45be', 'dda0a128-0a15-5972-93f6-74e3dc771771', 'Correct: TOTP is time-based.

Why other options are incorrect: Option B: It is one-time. | Option C: CSS rules style. | Option D: Routes are networking.'),
('9f88ccfd-7fb0-5b15-858d-b03a71f8ca63', 'ecc3b8aa-8f4b-543a-82fd-a8df6f9e764b', 'Correct: Delegation grants temporary access.

Why other options are incorrect: Option B: Permanent admin is risky. | Option C: Authentication remains. | Option D: Sharing is unsafe.'),
('030ba3b7-1c5d-59f5-be73-6850c008b5e3', '01bb636c-9dac-5481-8f15-408cb5609db0', 'Correct: IoT security secures devices.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Email routing is separate.'),
('8dfb4be4-8e88-5355-a0ff-24f449041c7b', '0652df6f-1157-5dfe-85ef-3cacae9d9f90', 'Correct: DevSecOps integrates security into pipelines.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Email routing is separate.'),
('34181953-7013-54c6-a2ac-99eab2b25fdf', '14827e12-ae4b-5c64-a2f2-10ea156e5588', 'Correct: Homomorphic encryption computes on encrypted data.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Email routing is separate.'),
('5c022cae-fef0-5736-942a-169151c345df', '2bf08e1e-90b1-55eb-8545-ab1b98570e20', 'Correct: Maturity models guide improvement.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('29662832-7c63-5319-8ba5-af6957815865', '15dc1b62-ac8b-5a95-a2e8-3c61a3316bef', 'Correct: SCA analyzes dependencies.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('c10aa342-d9cc-5ad8-98ac-3af0fbdaf97a', '8138c5b8-cf2d-5cdb-9d25-f5f7a7775060', 'Correct: Models define access rules.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS rules style. | Option D: Routes are networking.'),
('0483a282-ef63-57b1-b880-262374dc8eda', 'd2cc6551-e2dc-51ab-ac9a-2a9760a53f7d', 'Correct: EAP-TLS uses certificates.

Why other options are incorrect: Option B: Passwords are weaker. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('7192da8b-488d-5015-be36-869a960f9f9d', 'b0cc4da1-dea7-5117-8f45-29de50f72535', 'Correct: AE provides confidentiality and integrity.

Why other options are incorrect: Option B: Integrity is also provided. | Option C: Availability is separate. | Option D: Routing is networking.'),
('f580c5ea-2d5c-595b-8d6e-7bf856f3c6a8', '2ca6a440-400c-551f-9d17-bc60cc002906', 'Correct: Namespaces isolate workloads.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('5a830c61-b464-58c5-b08d-544b238cc157', '1c384a7c-20ea-5429-8297-587a7d9b6b34', 'Correct: Microsegmentation is fine-grained.

Why other options are incorrect: Option B: Coarse access is less secure. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('68ad525b-65bb-5037-ad72-ac047f42f180', '0a000d50-261a-5a51-9247-0e3f67cd2608', 'Correct: Network forensics analyzes traffic.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Email routing is separate.'),
('47a517f5-1448-5ecc-a4d5-9f371552b264', '295513c7-2e4b-52c2-ac91-9c2627437b89', 'Correct: Enclaves protect sensitive data.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS rules style. | Option D: Routes are networking.'),
('a858efcb-1bc5-5b3d-b7d1-ef02d22a22ee', 'bbec3eb1-6808-56d6-a121-9daa77f2e7df', 'Correct: Readiness enables evidence collection.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('7db72109-992c-5eae-a404-34029151c131', '91cf5d63-b711-538e-a7f6-ad5fe0273784', 'Correct: SRI verifies external scripts.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('28a7d2f9-0fee-563e-8177-55508dd26fda', '2c3ea62f-999e-5fb1-bacb-39b6bacba32a', 'Correct: UBA detects anomalous behavior.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS rules style. | Option D: Routes are networking.'),
('c7d8d1ea-e080-5e7b-b387-46383352e98f', 'bcdf5ce6-02ae-5b2e-a2c4-14c01765c1d3', 'Correct: Fileless malware lives in memory.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routing tables are networking. | Option D: CPUs are hardware.'),
('1556a90a-2348-5b04-8c3d-5220068be20b', 'a1dd8bc7-3da4-54b5-82de-ebf769a30d9c', 'Correct: DPAs define data handling.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS rules style. | Option D: Routes are networking.'),
('a6f2061c-1782-57d7-b49d-0dfe63793745', '826a6e33-84dd-5afd-b40d-df9219bf2ed3', 'Correct: Adaptive auth uses risk signals.

Why other options are incorrect: Option B: Encryption is separate. | Option C: CSS rules style. | Option D: Routes are networking.'),
('d67a8a6b-d9b8-5ad4-b0d8-cff6bd5f9713', '26582cb2-43a8-5fd3-8017-dd776b11bb01', 'Correct: SMPC computes without raw data sharing.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Email routing is separate.'),
('2da6def2-6047-5de4-8842-d03cc8639043', '2857532a-c518-575c-b382-132ba7b91daa', 'Correct: Risk-based approaches focus on real risks.

Why other options are incorrect: Option B: CSS is styling. | Option C: Users remain. | Option D: Firewalls remain.'),
('f452107d-ac81-508c-ba9a-57a884486563', '481ae928-c19c-5de7-b762-61ea70e2abca', 'Correct: Hybrid combines strengths.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('4843c921-fb31-5667-8e20-cead06921c09', 'cccbe21d-e8c8-5df6-8b00-bc35bbbdcfca', 'Correct: Interception raises security/privacy concerns.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('db3ae521-a0cf-59e2-a065-8fb8651a70b8', '56326605-6373-5d90-8be7-00ae0da0a873', 'Correct: Layered defenses cover gaps.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('34de7af8-db56-5e8c-843e-d1ebd30343ea', 'e24e0181-cda0-537d-ba15-870dc7f5393e', 'Correct: Hunting finds threats pre-alert.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('c379a462-d78d-5345-97e4-c8e24cfe5e25', '6c6d2b20-3fbe-5503-b211-d700d169e0b3', 'Correct: AI models face poisoning/leakage risks.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('f977e8a0-c391-5379-acd7-34a37d7f3e97', '92d2bc24-3162-53c5-871e-80350f0bffa9', 'Correct: Software engineering applies systematic, disciplined and quantifiable approaches to software development and maintenance.

Why other options are incorrect: Option A: Ad-hoc coding is not engineering. | Option C: It is broader than any language. | Option D: It is software, not hardware design.'),
('76652249-b6ad-53bc-80b2-7485bf7a6a81', 'e039191a-33a2-56ca-a1da-e10b5e8ae4ef', 'Correct: A software product includes programs, documentation and supporting data.

Why other options are incorrect: Option A: Code alone is incomplete. | Option C: An executable is one artifact. | Option D: Hardware is separate.'),
('33471c34-e093-5303-8206-fcf513b0f57c', 'ffbe83d3-293b-5a76-995c-b44c8acba0b0', 'Correct: The software crisis describes chronic cost, schedule and quality problems in large projects.

Why other options are incorrect: Option B: Hardware shortages are separate. | Option C: Viruses are a security issue. | Option D: Language errors are local.'),
('6091000c-1bc6-5b8c-9ece-d70b7c1d8b7b', 'fc037203-e75d-5d69-b4bc-e67334bf9ba1', 'Correct: Ignoring requirements violates sound engineering practice.

Why other options are incorrect: Option A: Modularity is a core principle. | Option B: Abstraction is a core principle. | Option D: Separation of concerns is a core principle.'),
('91b7bb7a-5b70-56b6-ba12-05fdfa17da6e', 'f571b920-5625-524c-8dd1-63c2949442ab', 'Correct: Ethics covers professional conduct and responsibility.

Why other options are incorrect: Option A: Profit alone is not the ethical standard. | Option C: Documentation is often required. | Option D: Language choice is technical.'),
('912790c0-d99e-50bc-a8f9-e2da25baa680', 'aef82623-5646-56c2-9011-2d2e7e7bf7c3', 'Correct: Stakeholders include users, clients, developers and others affected.

Why other options are incorrect: Option A: Developers are one group. | Option C: Testers are one group. | Option D: A database is not a person.'),
('a86c4eff-c8ae-58b8-9983-4fce198124d5', '877c6908-1644-56b0-b2da-b0073dd35e00', 'Correct: Quality means satisfying requirements and user needs.

Why other options are incorrect: Option A: LOC is a poor quality measure. | Option C: Team size is not quality. | Option D: File size is irrelevant.'),
('fc659f8e-7cc9-5198-95d0-323257d94638', '53bc8245-acc0-58e6-a205-e0eaa1eb507f', 'Correct: Software engineering addresses practical construction under real constraints.

Why other options are incorrect: Option A: Theory is computer science. | Option C: Hardware is separate. | Option D: Proofs alone are not the focus.'),
('e9e0e185-829f-5fe2-a6c5-0c67f661ab4b', 'c4b2699e-37d5-50e2-9ef9-dd861ffa65c1', 'Correct: Many interacting parts and requirements raise complexity.

Why other options are incorrect: Option A: Small teams can still build complex systems. | Option C: Documentation length is not complexity. | Option D: Few users do not reduce structural complexity.'),
('b426dabe-6c20-5dcf-bce8-348b3d7d2570', '34035494-e82d-5daa-afc0-770aca604758', 'Correct: Maintenance changes and environment shifts degrade software.

Why other options are incorrect: Option A: Hardware failure is separate. | Option C: Disk speed is irrelevant. | Option D: Manuals are not the cause.'),
('a3a3bc1f-04a7-564b-8536-a79c4b5a4194', 'efd764ee-b656-5b68-8d69-b291fa151d96', 'Correct: Standards make code easier to read and maintain.

Why other options are incorrect: Option A: Standards guide rather than ban creativity. | Option C: Testing remains essential. | Option D: Size is not the goal.'),
('7add6e3d-28fd-5692-a3eb-817c6ea75ecc', 'b97a8cb9-7e9e-5d8b-8cb5-3e207875aee3', 'Correct: Reviews catch issues early and share knowledge.

Why other options are incorrect: Option A: Execution is testing. | Option C: Deletion is refactoring/maintenance. | Option D: Comments are separate.'),
('79f20e38-7a59-5d10-b4fd-e9fd27ae2935', '364da666-1d7a-588f-94aa-2f67728016a6', 'Correct: Consistent names aid understanding.

Why other options are incorrect: Option A: Speed is unrelated. | Option C: Bandwidth is networking. | Option D: Capacity is storage.'),
('d2a41e15-f868-5331-a9d9-f9575fb65813', 'eaf0932b-4fb1-50dd-a446-6027442bbf44', 'Correct: Refactoring improves design while preserving behavior.

Why other options are incorrect: Option A: Features are separate. | Option C: Tests remain. | Option D: Rewrite is not refactoring.'),
('913059d4-0081-5098-8d41-61eafabbbc74', '292431d8-f958-5c6f-9628-de15ab407458', 'Correct: VCS records history and supports collaboration.

Why other options are incorrect: Option B: Compilation is separate. | Option C: Encryption is separate. | Option D: Database design is separate.'),
('0f722f3f-76c4-525c-ae9a-ecca9cc61087', '2e937cab-7ac6-5acc-83f8-22f7690f987c', 'Correct: Pair programming pairs driver and reviewer roles.

Why other options are incorrect: Option A: They work on the same task. | Option C: Two people participate. | Option D: Testing is still done.'),
('4e2c5a22-a515-5b3a-bf66-d71bb7639a73', 'd0275c7d-f949-5e26-bb58-e44fb8e2f97b', 'Correct: Shortcuts create future rework cost.

Why other options are incorrect: Option A: Licenses are financial, not technical debt. | Option C: Hardware is separate. | Option D: Testing budget is separate.'),
('0d660c3d-f0fb-551e-b391-4bd593650990', '9738e508-8964-5e8f-9a53-7df0a02d780b', 'Correct: Waterfall proceeds through ordered phases.

Why other options are incorrect: Option A: Iteration is Agile. | Option C: Testing is one phase. | Option D: It is a process model.'),
('eb190f20-4caf-58f4-aacb-80f8e54b95aa', 'f5d25943-26c4-5d36-96c3-4f45d6584f56', 'Correct: Increments build the product in usable slices.

Why other options are incorrect: Option A: That is big-bang delivery. | Option C: Documentation is part of increments. | Option D: Tests accompany increments.'),
('2b3a9a4b-25c9-5b19-89de-7d9d1bd009fe', '27eb4e9b-59a6-5909-a55e-ac8ad6fa43da', 'Correct: Spiral combines iterative development with risk analysis.

Why other options are incorrect: Option B: Planning is included. | Option C: Coding is one activity. | Option D: Deployment is one activity.'),
('da3be204-b9f8-5bac-979d-591390c13642', 'ec32976e-7910-5a6c-bd7c-88b542057ba9', 'Correct: Prototypes help validate understanding early.

Why other options are incorrect: Option A: Prototypes do not replace testing. | Option C: Prototypes are usually not production. | Option D: Team size is separate.'),
('9a3f1bcf-da5c-593c-a3b9-cf0021aadf74', 'cbceca2b-91e8-5ee7-a0ac-de290d7aaf23', 'Correct: V-model links development stages to corresponding test levels.

Why other options are incorrect: Option B: Tables are data, not phases. | Option C: User stories are Agile. | Option D: Sprints are Scrum.'),
('4a49d64a-3b3a-517c-8131-77fa1f229416', '93958222-509e-5043-a8b5-9c780f108743', 'Correct: Late changes are costly in a sequential process.

Why other options are incorrect: Option A: Waterfall has little iteration. | Option C: It is document-heavy. | Option D: Testing exists.'),
('5d7a1159-86fc-5f11-ac06-9a4b90653ce3', '25d86e45-99e9-55df-95de-ad83ed0eabda', 'Correct: Increments enable early value and feedback.

Why other options are incorrect: Option A: Stable requirements suit Waterfall. | Option C: Feedback is a benefit. | Option D: Team size is not the sole factor.'),
('fb5ef486-13fd-5971-bbb7-fec9adf62a80', '9515ac51-ca29-5e0f-ac14-8fd74225d474', 'Correct: Testing reveals defects and provides quality information.

Why other options are incorrect: Option A: Exhaustive proof is usually impossible. | Option C: Requirements remain essential. | Option D: Hardware design is separate.'),
('a898cafd-ca1f-5f46-98b5-f17ef26af442', 'ec5a2edd-08fe-52e0-99a5-14488a14b18c', 'Correct: Units are tested in isolation.

Why other options are incorrect: Option A: That is system testing. | Option C: UI testing is one type. | Option D: Database testing is one type.'),
('888ec9bc-208b-5cab-b114-0e117498c6eb', 'd77e0d42-ab41-5bab-8415-04b65e9e119e', 'Correct: Integration tests check component interfaces.

Why other options are incorrect: Option A: That is unit testing. | Option C: Performance is a separate concern. | Option D: Security is a separate concern.'),
('7ab64b7c-5112-5ab2-a0a6-a6747803ea95', 'e4ae06c1-e1b9-5a1d-921e-180fbbf5eeef', 'Correct: Black-box tests use external behavior.

Why other options are incorrect: Option A: That is white-box. | Option C: Compiler output is not a test basis. | Option D: Memory layout is internal.'),
('b5b501de-a307-5f6d-b394-8cee1f963c83', 'a0c5a6e3-e3f1-5f75-bbd6-725917a748af', 'Correct: White-box tests examine internal paths.

Why other options are incorrect: Option A: Requirements are black-box. | Option C: Feedback is separate. | Option D: Deployment is separate.'),
('45817a6f-3b0c-58b9-a5ae-a039644d192d', '1a97baee-e5bf-5a7b-86bf-ed11e2723c0e', 'Correct: Regression tests re-check existing behavior after changes.

Why other options are incorrect: Option B: Tests are retained. | Option C: Existing features matter. | Option D: Performance is separate.'),
('c11708e6-28e6-5408-b581-3a8d675d0645', '025b5778-05e8-533f-ac63-2fb53e3d2420', 'Correct: Defects cluster at boundaries.

Why other options are incorrect: Option A: Random testing is different. | Option C: Both valid and invalid boundaries are used. | Option D: Invalid-only is incomplete.'),
('396c7d93-625e-5c7c-bc5b-c2e4d1baf7e7', 'bc59d886-6b0c-55ad-bb8e-68988921c044', 'Correct: One representative per class is tested.

Why other options are incorrect: Option A: It is systematic, not random. | Option C: Valid classes are included. | Option D: Classes are not limited to numeric.'),
('7b6a2829-2eb2-56b7-8131-beda373ec312', 'eb5c4856-4c6f-5b0b-a530-a8ce6431b410', 'Correct: Oracles decide whether observed behavior is correct.

Why other options are incorrect: Option A: A server is infrastructure. | Option C: A compiler translates code. | Option D: A network device is hardware.'),
('7a41345b-4b71-5a56-945e-eeee08e0427a', 'bf21583f-d98e-562b-8d00-db135cacd3d8', 'Correct: Agile prioritizes working software and collaboration.

Why other options are incorrect: Option A: Agile values working software more. | Option C: Planning still occurs. | Option D: Short iterations are typical.'),
('d770ce70-1bd4-515d-abf2-bbbeacd6e2f4', '431c49d7-0e67-545b-80a8-7944c41d9c42', 'Correct: Sprints are time-boxed iterations.

Why other options are incorrect: Option B: Sprints repeat. | Option C: Testing tools are separate. | Option D: Schema is database design.'),
('a370c947-cd5f-54be-bac4-49eee2de14ff', '908b1edb-4128-5ce2-bd14-d1511aadd61b', 'Correct: Backlogs list desired features and tasks.

Why other options are incorrect: Option B: Repositories store code. | Option C: Reports are outputs. | Option D: Servers host applications.'),
('fd84d9d1-4fa2-59a3-b10e-46d351127f61', 'c2cfa63d-00e9-516c-a7f0-eb3b8475968f', 'Correct: Stand-ups synchronize the team quickly.

Why other options are incorrect: Option A: Documentation is not replaced. | Option C: Design occurs elsewhere. | Option D: Code is written outside the meeting.'),
('b26de9e9-d69d-53b0-8a26-83276621c48a', '97d70a8e-f08f-5ad8-af6e-11484b580766', 'Correct: CI merges and verifies changes frequently.

Why other options are incorrect: Option B: Late integration is discouraged. | Option C: Version control is essential. | Option D: Automation is typical.'),
('dbb420c8-d162-53ec-9e99-0789d94e4c44', '787690b2-b3fe-523c-8e96-f6309de0fc74', 'Correct: Agile embraces change for competitive advantage.

Why other options are incorrect: Option B: Requirements can evolve. | Option C: Feedback is valued. | Option D: Frequent delivery is preferred.'),
('0b0b1191-aa60-5543-b352-0cff69458444', '92fb67ee-0919-5e94-aae3-310571bdaa77', 'Correct: Velocity estimates work completed per sprint.

Why other options are incorrect: Option B: Team size is separate. | Option C: LOC is not velocity. | Option D: Uptime is operational.'),
('30361766-1a6d-5189-ad08-863819fea7cb', 'fafcb26f-f6c4-5fbd-8f08-8f30b4d1b137', 'Correct: Maintenance covers post-delivery changes.

Why other options are incorrect: Option B: Initial development is separate. | Option C: Testing is one activity. | Option D: Deployment is one activity.'),
('77cff9ca-2a37-57b5-bf86-a396f7f550cf', '07c8afc2-0ac7-532b-81cb-ebe896d4cead', 'Correct: Corrective maintenance repairs faults.

Why other options are incorrect: Option A: Features are adaptive/enhancement. | Option C: Hardware is outside software. | Option D: Cables are physical.'),
('39ec276d-8bfd-502b-8568-2eb4413c75d4', '8e6b3409-edb5-5787-a30c-eb925304306f', 'Correct: Adaptive changes respond to new platforms or environments.

Why other options are incorrect: Option A: That is corrective. | Option C: That is perfective/enhancement. | Option D: Deletion is retirement.'),
('1a6d295b-89ec-5d54-b550-c28e09fabdbb', '780ec177-259f-5dcd-8a8f-072936801c74', 'Correct: Perfective maintenance improves quality attributes.

Why other options are incorrect: Option B: Fixes are corrective. | Option C: Adaptation is adaptive. | Option D: Documentation removal is not maintenance.'),
('ea3ce626-ef99-5c6a-ac58-2559151eafc0', 'eb1ec78f-27e4-5317-b552-45bfa904a2cc', 'Correct: Outdated tech and poor documentation raise maintenance cost.

Why other options are incorrect: Option A: Modern tools reduce cost. | Option C: Tests are not the problem. | Option D: Small size is not a legacy issue.'),
('aa6b324e-fbb1-51f2-9c14-703cbe148aeb', '06963630-34c2-5c0b-8e9e-37f0dbaac747', 'Correct: Functional requirements define system behavior.

Why other options are incorrect: Option B: Performance is non-functional. | Option C: Coding standards are implementation. | Option D: Deployment tools are infrastructure.'),
('c191bf42-6e97-5db5-ab10-3127a07ea221', '39d33196-e7eb-5a72-a54f-c07bd5fa4dca', 'Correct: Non-functional requirements constrain quality.

Why other options are incorrect: Option A: Behavior is functional. | Option C: Tables are data design. | Option D: User stories can express either.'),
('8c014185-62fe-5434-8da6-d296c5bb41fa', 'ab1dcbde-a423-5f02-a027-0ffe8838a39f', 'Correct: Elicitation discovers stakeholder needs.

Why other options are incorrect: Option A: Testing verifies behavior. | Option C: Deployment releases software. | Option D: Coding implements design.'),
('c0be1c9b-c6a7-5375-805b-c0dd1cdd6642', '77ed4e9b-541d-52fa-8ef9-c0a4fd1d712d', 'Correct: Use cases capture actor-system interactions.

Why other options are incorrect: Option B: Indexes are database structures. | Option C: Compiler flags are build options. | Option D: Cables are hardware.'),
('1a84c435-2ae5-51e2-b1e2-72f436e99982', 'ee137f12-a23b-5011-b07f-abaf846cae51', 'Correct: Traceability shows coverage and impact.

Why other options are incorrect: Option B: Encryption is security. | Option C: Deletion is not traceability. | Option D: Compilation is build.'),
('da101c42-ccaf-5a74-bb4f-646a1c39b88b', 'cafb2e47-4e6e-5afa-aeaf-2ddc6a779dcb', 'Correct: Ambiguity causes mismatched expectations.

Why other options are incorrect: Option A: They reduce clarity. | Option C: They may increase rework. | Option D: They harm design.'),
('fbc8212d-9f08-5f8e-a384-3319dc8344e9', '1736f258-e939-5006-9f14-bbd8df24d521', 'Correct: SQA covers process quality across the lifecycle.

Why other options are incorrect: Option A: Testing is one part. | Option C: Documentation is one artifact. | Option D: Hardware is outside SQA.'),
('a54eccf9-7433-5a6c-95e1-1163d3d36036', 'ba30e070-b3dd-595e-993d-5e88d5067985', 'Correct: Reliability is a software quality attribute.

Why other options are incorrect: Option A: Monitor color is hardware. | Option C: Keyboard layout is peripheral. | Option D: Desk size is physical.'),
('9a130858-080a-5c6a-ad64-b69cf40708bd', '4eba3475-964b-5cf5-989d-ac0b78c39e88', 'Correct: Audits check compliance and quality.

Why other options are incorrect: Option B: Compilers translate code. | Option C: Protocols govern communication. | Option D: Databases store data.'),
('5fe6dabb-499b-57d5-919a-879218145873', 'c96bd638-4a36-5ee8-9acb-ed22cf8fd2b8', 'Correct: Verification checks conformance to specifications.

Why other options are incorrect: Option B: That is validation. | Option C: Hardware speed is separate. | Option D: Desk cleanliness is irrelevant.'),
('296eada6-e9bb-5501-85ec-da859c906e20', '13265ae6-d889-5542-8ce4-6f09cd1033c6', 'Correct: Management coordinates scope, time, cost and quality.

Why other options are incorrect: Option B: Managers do not write all code. | Option C: Testing is one activity. | Option D: Deployment is one activity.'),
('734229ba-10d8-5a8b-a04a-4ec2daf3a186', '4218afee-e705-5a90-af5c-806f30f57e5b', 'Correct: Schedules sequence work over time.

Why other options are incorrect: Option B: Budget is separate. | Option C: Names are not a schedule. | Option D: Code is a product.'),
('64c74a4d-cfe7-5998-9fcf-a55dc6d4346d', 'f81f01be-ca5c-5792-bb82-a5887cf6cd24', 'Correct: Gantt charts visualize schedules.

Why other options are incorrect: Option B: Schema is database design. | Option C: Topology is networking. | Option D: Coverage is testing metrics.'),
('07811ded-3589-547c-ae40-1a35bbb04c34', '6c0da508-2744-50e3-b6ca-cc5bffd7627b', 'Correct: Critical path tasks cannot slip without delaying the project.

Why other options are incorrect: Option B: It is not the shortest. | Option C: It is determined, not random. | Option D: Documents are unrelated.'),
('2ae2dc79-219d-5100-9c33-1acd092a67db', 'df51fabe-9805-5111-b4f2-754375d7d49a', 'Correct: Metrics quantify properties like size and complexity.

Why other options are incorrect: Option B: Languages are not metrics. | Option C: Hardware is physical. | Option D: Cables are networking.'),
('9a903088-2dc8-5844-825b-e2bb3eba7fd9', 'affd675f-9a61-5e0f-bbc7-eacbe9a56688', 'Correct: LOC measures program size.

Why other options are incorrect: Option B: Reliability is separate. | Option C: Security is separate. | Option D: Usability is separate.'),
('abfdda2e-d7cb-5a54-8b14-df5266e38fd0', '9e137f06-4fb2-5a20-8c30-8693e0bb109b', 'Correct: Cyclomatic complexity counts decision-based paths.

Why other options are incorrect: Option B: File size is bytes. | Option C: Network speed is bandwidth. | Option D: Rows are data.'),
('b789bfd2-07b8-587d-b692-31f8338380ce', '01d075f2-b94e-5f98-94ed-1ca693d6b973', 'Correct: Density normalizes defects by size.

Why other options are incorrect: Option B: High density means many defects. | Option C: Testing may still occur. | Option D: Performance is separate.'),
('e3869d01-c659-5720-b9e8-8446cd5b8645', 'cd320772-948a-5d8b-8a0b-54b8375bcb63', 'Correct: Design bridges requirements and implementation.

Why other options are incorrect: Option B: Reverse direction is reverse engineering. | Option C: Tests verify behavior. | Option D: Hardware is separate.'),
('41d0233e-65ab-58bc-80fa-d324d475be13', '61506a4c-5dfa-54d1-b563-8e20b4dfc133', 'Correct: Modularity decomposes systems into manageable parts.

Why other options are incorrect: Option A: One module is monolithic. | Option C: Interfaces are essential. | Option D: Globals increase coupling.'),
('8c4a77ac-5696-5706-a412-ab267615fb03', '3471c8a0-ab48-5e89-aabd-51fed3cfa25c', 'Correct: High cohesion means focused modules.

Why other options are incorrect: Option B: That is coupling. | Option C: LOC is a size metric. | Option D: Team size is separate.'),
('147bdd96-23d6-5bf7-95f7-18b114a1c04c', '6df6854b-bb26-5403-8a75-79c9c0188e05', 'Correct: Coupling measures inter-module dependencies.

Why other options are incorrect: Option B: That is cohesion. | Option C: Size is separate. | Option D: Testing is separate.'),
('21ad3cd9-d8c5-5f16-9b35-b64cdd890088', '557bad2f-4b86-56c4-a10f-0efbf15d74b1', 'Correct: Focused modules with few dependencies are easier to maintain.

Why other options are incorrect: Option B: That is poor design. | Option C: Modules are needed. | Option D: Global state increases coupling.'),
('9d3a07c6-6f38-55a9-9ad3-e7c16ef7630e', 'd3cece6b-3c57-5e23-bd2d-47734c96725b', 'Correct: SRP assigns one responsibility per class.

Why other options are incorrect: Option B: Method count is not the rule. | Option C: Variable count is not the rule. | Option D: Developers are unrelated.'),
('cf102cca-ebdb-5a6c-8ab9-4ecd7bc3d5f8', 'b8c9504c-111a-5b6f-868c-1efff02eed5e', 'Correct: SCM controls versions and changes.

Why other options are incorrect: Option B: Coding is one activity. | Option C: Testing is one activity. | Option D: Deployment is one activity.'),
('5efb8a15-7918-57b1-abba-b81afaa27b39', '77cab0e6-8b7c-5067-a07f-2adb16439593', 'Correct: Baselines provide stable reference points.

Why other options are incorrect: Option B: Baselines are controlled. | Option C: Compiler errors are defects. | Option D: Network baselines are separate.'),
('ec4ff98b-9ba3-51d6-af3c-29d79dafacf0', 'c56cc214-0a1f-58a7-9c5a-99f28e35646b', 'Correct: CCBs govern change approval.

Why other options are incorrect: Option B: Coding is by developers. | Option C: Testing is by testers. | Option D: Hardware design is separate.'),
('5d790f3a-b7b7-5679-9c56-e2780ea458f1', '44050644-9985-5417-b52e-5b21f2000877', 'Correct: Architecture defines major structures and interactions.

Why other options are incorrect: Option B: Syntax is language-level. | Option C: Tests are verification. | Option D: Rows are data.'),
('31b51405-0e92-522a-98dd-16d42e81e7ae', 'fcedf8ab-ecb2-5dda-b839-855236c17716', 'Correct: Layers define allowed dependency directions.

Why other options are incorrect: Option A: Layers are structured. | Option C: Multiple modules exist. | Option D: Databases are one component type.'),
('dfeee217-c00e-5c22-b8d3-6cab03a12a5b', '3fc35e18-40d8-5267-91d7-ea88770e0aaf', 'Correct: Clients request services from servers.

Why other options are incorrect: Option B: Comments are documentation. | Option C: Bugs are defects. | Option D: CPU and memory are hardware.'),
('5d9fecfd-78da-514a-9923-ac3f19f9e50e', 'b5c887b0-f7cf-5695-a71b-006839dcbd71', 'Correct: Microservices are small, independent services.

Why other options are incorrect: Option A: Monolith is the opposite. | Option C: Libraries are not services. | Option D: Tables are data structures.'),
('b0e00085-d95c-5f42-8849-c15441a85697', 'e339aaf8-77e4-5ab4-9fc9-5591e3d30de4', 'Correct: Risk management addresses threats to project success.

Why other options are incorrect: Option A: Ignoring risks is poor practice. | Option C: Testing is one activity. | Option D: Coding is one activity.'),
('f3abfd51-8661-5644-b866-442ddd2e812b', 'd7c2ba2d-f10f-52bb-a1cd-9df38002796a', 'Correct: Probability estimates likelihood.

Why other options are incorrect: Option B: Cost is impact. | Option C: Tests are verification. | Option D: Team size is separate.'),
('577e4d2d-af03-5a2f-b3f9-4a3b22c44c23', '4730a96b-5938-55df-8a6c-8aca193d7113', 'Correct: Exposure combines likelihood and consequence.

Why other options are incorrect: Option B: Team size is unrelated. | Option C: Code size is not the formula. | Option D: Tests and defects are separate.'),
('824f344b-82e4-5077-bcd1-1f4fe6257d9f', 'f30ba57d-2150-56a9-8e24-7d066e1997ff', 'Correct: UI design addresses user interaction.

Why other options are incorrect: Option A: Schema is data design. | Option C: Compiler optimization is build. | Option D: Routing is networking.'),
('f0b2de3c-962e-5ea2-b9cb-c36468b4b00c', '45b63058-1ec5-5c14-a576-c02939e0569d', 'Correct: Usability measures user effectiveness and satisfaction.

Why other options are incorrect: Option B: Code size is not usability. | Option C: Database speed is performance. | Option D: Latency is networking.'),
('f8cb9a38-2545-5019-8ee4-9e474cda5364', '7970f8d0-fa44-518d-a164-05ee05a9a043', 'Correct: Consistent interfaces reduce learning effort.

Why other options are incorrect: Option B: Code size is unrelated. | Option C: Feedback is important. | Option D: Navigation is needed.'),
('57896409-89c2-57df-a621-0755f3b88594', 'cca73ee0-3880-57da-b936-3529950cab92', 'Correct: Security engineering addresses threats and vulnerabilities.

Why other options are incorrect: Option B: Speed is performance. | Option C: Cost is project management. | Option D: Features are functionality.'),
('bba372b9-088b-5e1b-88fb-26d384585210', '4ce2a633-966a-5426-85fe-9b3b46640f5e', 'Correct: Validation blocks malicious input.

Why other options are incorrect: Option B: Speed is unrelated. | Option C: Usability is separate. | Option D: Code size is separate.'),
('0fbec7b3-6223-5839-b7c2-8d82050f36bd', '932b0c7c-fe40-525b-a853-738411df2233', 'Correct: Threat modeling finds risks during design.

Why other options are incorrect: Option B: Testing remains. | Option C: Code size is not the goal. | Option D: Authentication is important.'),
('0348295f-7596-55ad-8e2a-a2727dbf341b', 'f36494f5-6af3-5909-beba-27df55925c2e', 'Correct: Specifications are tangible engineering artifacts.

Why other options are incorrect: Option A: Verbal promises are not controlled artifacts. | Option C: CPU fans are hardware. | Option D: Keyboards are peripherals.'),
('893ca2b8-67b3-5428-8351-37d556a4d585', 'dbe2d1ad-da80-503c-9ce5-86c1571ff164', 'Correct: Processes organize development activities.

Why other options are incorrect: Option B: A statement is code, not a process. | Option C: Hardware assembly is separate. | Option D: Protocols govern communication.'),
('2561361d-ad57-5b06-be15-94149ea5af23', '9810a5bb-4089-57b9-8913-a786a70618dc', 'Correct: Methods are approaches; tools implement or support them.

Why other options are incorrect: Option A: Methods are not hardware. | Option C: Compilers are tools. | Option D: Test suites are tools/artifacts.'),
('8fddfaa7-e9a1-5343-9110-6fd07b0fc07e', '051fb2a4-c654-5d2c-87ab-f649fbd34a1e', 'Correct: Scale introduces coordination and quality challenges.

Why other options are incorrect: Option B: Large systems change frequently. | Option C: Testing is essential. | Option D: Scale increases complexity.'),
('12128165-a722-5f83-b376-feda8613ea9e', '273f0ae4-7061-58b0-8940-2c4f4dc6e6bb', 'Correct: Poor requirements and planning are common failure causes.

Why other options are incorrect: Option A: Stakeholder involvement helps. | Option C: Testing reduces failure. | Option D: Communication helps.'),
('0c53e0bf-ab0e-515a-83dc-ea173ad04170', '5806a098-c5b5-5b7b-82c0-e823ace1a795', 'Correct: Defensive code handles unexpected conditions safely.

Why other options are incorrect: Option B: Errors must be handled. | Option C: Inputs may be invalid. | Option D: Checks are essential.'),
('e653ee84-4866-505a-8ce8-07f38343565d', 'ffe3b730-a8d2-561b-b0d1-7eaf9d2d7834', 'Correct: Static analysis inspects source code directly.

Why other options are incorrect: Option B: Logs are runtime data. | Option C: Databases are separate. | Option D: Hardware is physical.'),
('ee58bc7e-9ab0-5c42-a14f-029f6a3c784c', 'b3aaf1a9-fa5b-5940-9dc8-65a38ef346a2', 'Correct: Unaddressed shortcuts increase maintenance cost.

Why other options are incorrect: Option B: Debt persists unless addressed. | Option C: Code changes often. | Option D: Testing remains important.'),
('8d1d5272-d8cb-525b-8a26-eaa0d6cfbd20', 'bf57a3bb-5b7b-5c5f-b65d-9acf1ac686ab', 'Correct: Regular refactoring keeps design healthy.

Why other options are incorrect: Option B: Features require design. | Option C: Tests remain. | Option D: Reviews remain valuable.'),
('4255a144-7994-512e-b5da-c72c9ae25913', 'ed00128a-7b2f-5fb7-bc88-17e229426c35', 'Correct: RAD uses rapid prototypes and feedback.

Why other options are incorrect: Option A: RAD is fast. | Option C: Users are central. | Option D: Documentation is secondary.'),
('584d7f6d-ae28-5491-9c41-86bc02760f62', 'a2c76a1c-4e1f-5cb8-abd1-5fbb50a91696', 'Correct: Spiral loops follow these activities.

Why other options are incorrect: Option B: Coding is one part. | Option C: Testing is one part. | Option D: Deployment is one part.'),
('07e91bd5-0d38-514d-97a7-5c518eeb5218', 'e0f098dd-1b4f-50bc-9795-94224a457fd9', 'Correct: Prototypes focus on exploration, not production quality.

Why other options are incorrect: Option B: Speed varies. | Option C: They are shown to users. | Option D: They encourage feedback.'),
('cfe951bf-4c20-5071-8724-5bc7fea48cb9', 'd7d9896a-fb27-5728-ba82-c4f110bda1bb', 'Correct: Risk analysis is central to each spiral.

Why other options are incorrect: Option B: Risks are addressed. | Option C: It is iterative. | Option D: Prototyping is used.'),
('edfb34b9-3dae-5089-a26b-41221b29e054', '573d21fb-7ec9-5174-9558-c286097eaeb2', 'Correct: Early increments validate risky areas sooner.

Why other options are incorrect: Option B: Risk is addressed early. | Option C: Feedback is valuable. | Option D: Requirements can change.'),
('28bd773b-0a43-5f12-b0bf-c62fbe75dddd', '04f54113-f148-52b7-a5e1-3949cd585c3e', 'Correct: Acceptance tests validate fitness for use.

Why other options are incorrect: Option B: Unit tests do that. | Option C: Compiler flags are build. | Option D: Hardware is separate.'),
('f610e01a-a9fe-5d53-9588-d9105c439e04', 'f0ce246f-b127-569f-9f30-4bb3f784f0e6', 'Correct: Test cases define inputs and expected outcomes.

Why other options are incorrect: Option B: Code is the subject under test. | Option C: Bug reports are outputs. | Option D: Screenshots are evidence.'),
('5a57ccda-82e1-5b61-b37f-bd38fbaca7fa', '61c592a7-cf9d-582e-b933-ffc8152566c7', 'Correct: Stubs stand in for lower-level components.

Why other options are incorrect: Option B: Databases are not replaced permanently. | Option C: Encryption is separate. | Option D: Compilation is separate.'),
('6f7040fa-72ff-5841-a9fc-07c5ac66a52d', '3c87adc8-a0fd-5bbe-afb1-63d8b393c6f4', 'Correct: Drivers call components during testing.

Why other options are incorrect: Option B: Hardware is separate. | Option C: Tables are data. | Option D: Cables are physical.'),
('401a16bb-07e8-5d1f-818f-354f7eb5f5ae', 'f81b0b58-459a-5dc6-9f7d-840f8d978a10', 'Correct: Statement coverage tracks executed statements.

Why other options are incorrect: Option B: Testers are people. | Option C: Bugs are defects. | Option D: Size is separate.'),
('281163fb-21d3-52b6-95a7-11a02320e951', '0424d06c-3ed4-523a-ad8a-2a510f80f23c', 'Correct: Branch coverage exercises both decision paths.

Why other options are incorrect: Option B: False paths matter too. | Option C: True paths matter too. | Option D: Decisions are exercised.'),
('20efc82e-a7c6-574b-a87b-ed144a9ad85e', '68771db2-5b93-5c84-9e70-dc1df69cc431', 'Correct: Mutations check whether tests detect injected faults.

Why other options are incorrect: Option B: Hardware is separate. | Option C: Network speed is separate. | Option D: Database size is separate.'),
('2ed268db-cb6a-5aa1-aaee-a07cf2d60b45', 'f13a1587-9a85-5bf5-bfdd-af1b6071a961', 'Correct: Combinatorial input/state spaces are too large.

Why other options are incorrect: Option B: Testing is costly. | Option C: Code changes. | Option D: Defects exist.'),
('57b1a7e3-3f39-58d2-9026-4fc969824a85', '87ff52f6-4f19-5a9f-927d-8d4506dccb71', 'Correct: False negatives miss real defects.

Why other options are incorrect: Option B: False positives flag non-defects. | Option C: Regression tests re-check behavior. | Option D: Unit tests target components.'),
('fe536a29-ef8f-569f-85fb-fa86b80acfb9', '3734ea6f-1e62-5c54-bdad-dda474fd6bca', 'Correct: Scrum Masters serve the team and process.

Why other options are incorrect: Option B: Developers write code. | Option C: Product Owner owns the backlog. | Option D: Database design is technical.'),
('08ffafb4-a297-53c8-b7ca-47572fe8e415', 'd6d45e46-580f-5ff6-8a36-382fe9f9ca08', 'Correct: Product Owners prioritize value and backlog items.

Why other options are incorrect: Option B: Testing is a team activity. | Option C: Deployment is DevOps. | Option D: Hardware is separate.'),
('8a0bc36d-a7ba-5715-a57a-f1e0a5103597', '45d5ff43-5e48-50dc-871f-bb2f568d0491', 'Correct: Fixed scope conflicts with Agile''s embrace of change.

Why other options are incorrect: Option B: Contracts are allowed. | Option C: Feedback is valued. | Option D: Planning occurs.'),
('5a9b96e2-db2d-5e94-9df3-0f6d2732277f', 'd30fbb41-bbe9-5f0e-8a2d-9d920ff1f5c5', 'Correct: DoD sets completion criteria.

Why other options are incorrect: Option B: Code is delivered. | Option C: Testing is included. | Option D: Documentation may be required.'),
('3df73383-258e-5c04-b003-bcb8e3c368da', '5e36d2d1-7d4e-51e6-bd97-4196bedb6838', 'Correct: Retirement decommissions software.

Why other options are incorrect: Option B: Features are enhancements. | Option C: Fixes are corrective. | Option D: Tests verify behavior.'),
('63df5aa0-d02d-575c-90f0-48fcc6fa7352', 'c6f72add-0288-56ff-83a5-870e78176940', 'Correct: Legacy systems are costly to understand and change.

Why other options are incorrect: Option A: Documentation lowers cost. | Option C: New systems are cheaper initially. | Option D: Test code is not the system.'),
('65660ba7-e98c-5be3-990b-9ed104d0e7c0', 'e05c6a9f-d3ea-543f-ac8e-6cdfef27496d', 'Correct: Accumulated changes can degrade structure.

Why other options are incorrect: Option B: Changes can complicate code. | Option C: Evolution involves changes. | Option D: Documentation is often imperfect.'),
('e3d77580-15db-556f-9da2-413b36b47844', 'be9dcc11-2694-5ad3-818d-0ce2a727baf7', 'Correct: Specifications record requirements for stakeholders.

Why other options are incorrect: Option B: Code implements requirements. | Option C: Hardware is separate. | Option D: Networks are separate.'),
('247e011d-297a-502f-b5c3-8e591efc196c', 'a5ffe178-d399-5d3b-83cf-ad75061dbd0f', 'Correct: Prioritization guides delivery order.

Why other options are incorrect: Option B: Users remain central. | Option C: Documentation may remain. | Option D: Testing remains.'),
('bdab47fa-64ff-5a3d-9558-bdc92d746665', 'a6d7d9f0-ec82-5e6a-9420-2c84d1c7081f', 'Correct: Quality attributes need measurable criteria.

Why other options are incorrect: Option B: They can be precise. | Option C: They exist. | Option D: They are not comments.'),
('b12fcfc8-748f-51f0-9327-ee6a56dc849a', '1c7ef1d6-a541-5bda-9744-4980fbb7bd97', 'Correct: Validation checks fitness for intended use.

Why other options are incorrect: Option B: That is verification. | Option C: Code length is not validation. | Option D: Desk cleanliness is irrelevant.'),
('11ae6458-9732-5395-85c9-616e2db49795', '74cfd28a-a127-502b-81e3-91c4b6f947c6', 'Correct: QMS organizes quality processes.

Why other options are incorrect: Option B: Languages are tools. | Option C: Database engines are software. | Option D: Protocols are networking.'),
('fcbac2fa-918a-55ff-b62a-725938bb0fbe', '59e1af24-0f36-50e1-b660-0e7adf391be4', 'Correct: Early prevention avoids expensive downstream fixes.

Why other options are incorrect: Option B: Defects persist. | Option C: Testing has cost. | Option D: Code changes.'),
('7bc23be2-3bf8-5ca3-88d5-536999cfa824', 'f84596dc-758b-5746-bddb-f8adac11b764', 'Correct: Milestones mark progress points.

Why other options are incorrect: Option B: Files are artifacts. | Option C: Rows are data. | Option D: Packets are networking.'),
('e10047b5-457d-5a79-8690-d4f0c1dc4447', '4778161e-7031-52e7-a947-a5e18c12bd29', 'Correct: COCOMO estimates effort based on size and factors.

Why other options are incorrect: Option B: Bandwidth is networking. | Option C: Database size is storage. | Option D: Temperature is hardware.'),
('0f81292c-a75d-5632-ba2b-bfe8abf164f7', 'f5581fe3-7be0-52b1-8560-36ea77eaae0a', 'Correct: New members add communication and training overhead.

Why other options are incorrect: Option B: More people can slow projects. | Option C: Testing remains important. | Option D: Size is not quality.'),
('77b1a32c-5149-54fd-b8ab-3f1875d80eb0', 'e00aea75-23b9-54d3-8dc9-f5946dd7ec80', 'Correct: Function points estimate functional size.

Why other options are incorrect: Option B: CPU cycles are hardware. | Option C: Disk blocks are storage. | Option D: Hops are networking.'),
('ac462cf9-ea56-5fa2-a31e-4b217bf7de44', 'c9c0becc-9f36-5fc3-85b7-622122e41a4a', 'Correct: DRE compares defects found before release.

Why other options are incorrect: Option B: Code size is separate. | Option C: Team size is separate. | Option D: Network speed is separate.'),
('ae58f160-e933-536b-be51-38a771479814', '86161f4f-7df9-5470-95c8-cb9d1ea53b32', 'Correct: LOC does not capture value or quality.

Why other options are incorrect: Option B: LOC is easily gamed. | Option C: Testing is separate. | Option D: Hardware is separate.'),
('f0f030a9-311f-5b1f-9cca-9c3a45c5eafe', 'c1663acb-1d33-524f-88bb-fce9b87158e5', 'Correct: Interfaces specify interaction contracts.

Why other options are incorrect: Option B: Tables are data. | Option C: Registers are hardware. | Option D: Cables are physical.'),
('8798e13d-ca81-5d53-b74f-911b5c34a52e', '6914580c-4159-584c-b863-c5966b98f102', 'Correct: OCP favors extension over modifying existing code.

Why other options are incorrect: Option B: Extension is allowed. | Option C: Deletion is not the principle. | Option D: It is a design principle, not runtime.'),
('0c28fa82-7f69-5f6e-8d6d-1037801d06c3', 'f67d9164-47a6-53fe-a559-ef2c2fea48ba', 'Correct: Fewer dependencies limit change impact.

Why other options are incorrect: Option B: Low coupling reduces dependencies. | Option C: Interfaces remain useful. | Option D: Testing remains.'),
('1f949771-d167-5c93-be71-ce2fbb6900e8', '0a8be02a-5f81-503e-a5e0-7e7894e064c2', 'Correct: Abstractions decouple policy from implementation.

Why other options are incorrect: Option B: Hardware is not the target. | Option C: Globals increase coupling. | Option D: Random dependencies are poor design.'),
('bad6d5ca-5cc8-5658-a0fb-ed62d6a2a151', 'fe62c260-4665-5436-905e-13e44fe2a6e9', 'Correct: VCS tracks file history and changes.

Why other options are incorrect: Option B: Binaries may be stored but not only. | Option C: Drivers are hardware. | Option D: Logs are runtime data.'),
('886386b3-e255-5b83-b7ed-3dbd6b38ae49', '5d9c0739-f143-5146-b5ba-47a41ba6be3d', 'Correct: Identification defines controlled items.

Why other options are incorrect: Option B: Deletion is not identification. | Option C: Changes are controlled. | Option D: Version control is essential.'),
('d8c2ae37-5629-5111-8948-3a6b66afd445', '1c059531-1e37-519b-9819-ee0954ed665a', 'Correct: Audits confirm consistency with baselines.

Why other options are incorrect: Option B: Testing remains. | Option C: Version control is essential. | Option D: Encryption is separate.'),
('d69a6d30-c68f-531b-993d-f9b7d031d1d7', 'b2f96448-1857-5278-9284-d790d45bffd1', 'Correct: Event-driven systems react to emitted events.

Why other options are incorrect: Option B: It is often asynchronous. | Option C: Components exist. | Option D: Batch is different.'),
('db2b6e9b-3942-56f3-bd97-8ae6146e6578', 'a92a2256-c4a0-5bd9-a9a8-3bf19f22b5cb', 'Correct: Evaluation checks quality attribute trade-offs.

Why other options are incorrect: Option B: Coding is separate. | Option C: Testing remains. | Option D: Hardware is separate.'),
('80647bcb-1b29-5b12-b15d-35da20dc2b32', '938eeca7-5d59-50da-97a0-6913b9ac2d3a', 'Correct: Architecture shapes the whole system.

Why other options are incorrect: Option B: They are structural. | Option C: They are usually documented. | Option D: They are software.'),
('38be8cc3-d339-5436-b2b5-27429ceb986d', '99ec323d-8d8b-5616-b2ad-cb4bd78f59e4', 'Correct: Mitigation reduces exposure.

Why other options are incorrect: Option B: Ignoring is not mitigation. | Option C: Risks are not added. | Option D: Deletion is not mitigation.'),
('f6b8c388-e009-566c-8654-dd447a7125de', 'a793836c-0b8a-5a60-981c-fbe1ec4af698', 'Correct: Registers track risks and treatments.

Why other options are incorrect: Option B: Code is not a register. | Option C: Tests are separate. | Option D: Hardware is separate.'),
('117e54de-b234-548d-9282-2b3703f8a950', '53d5b54f-693b-5527-bb64-82c7308a078d', 'Correct: Prioritization targets the biggest exposures.

Why other options are incorrect: Option B: Cost varies. | Option C: They can occur. | Option D: They are risks.'),
('d5b4a398-6e2b-5845-b366-f435f17e7a33', 'f9d821e0-b5d8-57a6-8c24-38b331e9e152', 'Correct: Wireframes outline UI structure.

Why other options are incorrect: Option B: Schema is data. | Option C: Network diagrams are topology. | Option D: CPU diagrams are hardware.'),
('4398ef7f-2e38-598e-9728-d333d10dba7e', '40728198-cf85-591c-bc51-4298e90d41f0', 'Correct: Accessibility supports diverse users.

Why other options are incorrect: Option B: CPU speed is hardware. | Option C: Database size is separate. | Option D: Code length is separate.'),
('090eeff7-7052-556c-bf81-a617f6fe9544', '05f892be-5ed9-5931-9b92-a36185ab10a5', 'Correct: Feedback informs users about system state.

Why other options are incorrect: Option B: Code size is unrelated. | Option C: Testing remains. | Option D: Feedback improves usability.'),
('0e6a1e8c-85bb-5c32-8512-7c5d95f8f1ec', '5ef8b48c-3be2-5a26-9fe5-d88af8b0ec1f', 'Correct: Authentication proves identity.

Why other options are incorrect: Option B: Integrity is separate. | Option C: Network speed is separate. | Option D: Code size is separate.'),
('2561c881-77be-54a2-9d75-d0e8f791f28e', 'a89f3ba2-9607-51a9-becd-8c5840b24bb9', 'Correct: Least privilege limits damage from compromise.

Why other options are incorrect: Option B: All permissions is unsafe. | Option C: Some permissions are needed. | Option D: Shared admin accounts are poor practice.'),
('6cf84a04-52cc-5f65-9561-c49a9b4719e1', 'f718f74a-801e-5b8b-8511-20e77c230bfa', 'Correct: Early security work prevents costly design flaws.

Why other options are incorrect: Option B: Late addition is costly. | Option C: It spans many phases. | Option D: Software security is not only hardware.'),
('cdb69335-79fb-574b-b7df-348cfa5c080f', '0238c9ea-da0c-5009-96fd-9e5f5c5507f4', 'Correct: Databases organize data for access.

Why other options are incorrect: Option B: Languages are tools. | Option C: Protocols govern communication. | Option D: Registers are hardware.'),
('3c1cd095-b808-54b0-b3a3-3cab1dd3891c', '120762d1-55a3-5855-98ed-cf9fdbdd2d52', 'Correct: DBMS manages database access.

Why other options are incorrect: Option B: CPUs are hardware. | Option C: Cables are physical. | Option D: CSS rules style.'),
('f53bc63c-3c42-5dfa-ba0a-e832645b68a1', '1746f6b1-f956-5d51-b085-6fa5f6f50131', 'Correct: Relations are tables.

Why other options are incorrect: Option B: Routes are networking. | Option C: Registers are hardware. | Option D: CSS rules style.'),
('5d83d6eb-f1bb-586f-b30c-5ad6256a6c38', 'b6cf24a6-25fa-5ce1-8b09-533e9e39569b', 'Correct: Tuples are rows.

Why other options are incorrect: Option B: Columns are attributes. | Option C: Tables are relations. | Option D: Servers host databases.'),
('5522e11b-9337-5a77-a264-45824c7512dc', '628d4950-c139-54c0-bc5b-5cfb73f93684', 'Correct: Attributes are columns.

Why other options are incorrect: Option B: Rows are tuples. | Option C: Tables are relations. | Option D: Routes are networking.'),
('9ee05546-e2e5-553a-9d6c-9c00296e36f7', '4f555332-2947-5668-9dc6-2183788db348', 'Correct: Primary keys identify rows.

Why other options are incorrect: Option B: Servers host databases. | Option C: Packets are networking. | Option D: Registers are hardware.'),
('c2761fe0-4c37-572c-9dc7-d54526e2cd9f', '43269eb7-4684-5990-9fa4-c2dfe019bff5', 'Correct: Redundancy can cause inconsistency.

Why other options are incorrect: Option B: Encryption is security. | Option C: Networks are separate. | Option D: CPUs are hardware.'),
('8d2aef58-909d-590b-9429-4fa9d3ecc9ef', '93db9dbe-910d-59c4-8cca-bc79af466f32', 'Correct: Schemas define structure.

Why other options are incorrect: Option B: Routes are networking. | Option C: Registers are hardware. | Option D: CSS rules style.'),
('63a51c5d-8499-54e4-bdad-bcd9f5f0186a', '1acc1d67-78ae-5009-9ed0-881bd4054b7c', 'Correct: Catalogs store metadata.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('48de44f6-0d98-5b04-9696-6b4b4a25ae40', 'c28869da-cff7-57e2-83d0-5eea1ede615a', 'Correct: Consistency keeps data accurate.

Why other options are incorrect: Option B: Encryption is security. | Option C: Compression is storage. | Option D: Styling is presentation.'),
('245e6cf0-3933-5c61-b553-4ef508a1cbc1', '03baa379-09e8-599b-9292-c5c83fbb35ce', 'Correct: DBAs manage databases.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routing is networking. | Option D: CPUs are hardware.'),
('49203023-2853-5b55-b78d-e2e16182d129', 'c1d8d54d-9682-56bf-afd5-cbb3d4dbad9e', 'Correct: Instances are current data states.

Why other options are incorrect: Option B: Schema is structure. | Option C: Routes are networking. | Option D: CSS rules style.'),
('ab491758-87f9-51f9-a5d3-73cb642d5d85', '3b95d735-da7e-5ef7-8a6b-c3cca4b6d522', 'Correct: Abstraction hides complexity.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('ae15f2c2-9293-5703-9936-2e885c5c2239', '7c607880-a4a9-5763-a28d-e44c81bdefe3', 'Correct: Views are virtual tables.

Why other options are incorrect: Option B: Files are physical storage. | Option C: Cables are hardware. | Option D: Registers are hardware.'),
('995a7ebf-4091-5bd0-aa91-fecbfdcd28bf', '478c1650-c5d1-5a94-80ad-5df4d7d71456', 'Correct: Schema describes logical structure.

Why other options are incorrect: Option B: Cables are hardware. | Option C: Registers are hardware. | Option D: CSS rules style.'),
('4c0cb71f-2c2b-55c3-9f6d-f90646db06a3', '1d867dd7-11f9-52eb-96f5-135d131e094c', 'Correct: DBMS manages data efficiently.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routing is networking. | Option D: CPUs are hardware.'),
('263e44c0-2010-5d35-a16b-506caf753419', '40d57c4a-b763-5584-9bd7-9d5f1e8a1e3c', 'Correct: Records are rows.

Why other options are incorrect: Option B: Columns are fields. | Option C: Tables are relations. | Option D: Indexes speed retrieval.'),
('ef2ccd7d-55d4-52e4-9c00-b3d7dce09e17', '65054aa4-4649-5852-a00d-93729fb96206', 'Correct: Databases organize data for efficient access.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('19a2c396-8020-5dcc-b317-9961b1633983', '77acd176-a45e-5839-9998-0c5627db92af', 'Correct: Centralization reduces duplication.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('3dd88bee-6296-5059-b746-2bf579ed7b06', '700314ae-51c7-5675-a31f-1d61a2a42bf8', 'Correct: DBAs handle database security.

Why other options are incorrect: Option B: Frontend handles UI. | Option C: Network handles routing. | Option D: UI design is presentation.'),
('a7dcc383-805c-5be7-a18b-d9e5410e2e41', '5cd37cea-d622-513b-bcc1-e8582cf86a54', 'Correct: Foreign keys link related rows.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('d478074e-ea18-5502-a23a-1378f5328d6c', '8f3e6396-1eb7-54bb-b22b-f9e11235aec9', 'Correct: Independence isolates apps from storage.

Why other options are incorrect: Option B: Encryption is security. | Option C: Data remains. | Option D: Styling is presentation.'),
('9918e442-1f49-5faf-8aff-bfd0c9ca15ed', '426b633e-d400-5d9d-b3ca-4c232536346e', 'Correct: Logical independence isolates views.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('8af6b485-2486-51ca-803b-59e9d738462f', 'e59364e8-a6cd-5ab9-b40f-16ece50a6ae8', 'Correct: Physical independence isolates internal changes.

Why other options are incorrect: Option B: External views are separate. | Option C: Encryption is security. | Option D: Routes are networking.'),
('e842f39a-b5d1-59a0-ba27-6c9eb52245d0', '7fc88335-ef6d-5619-9789-ae3a1109144b', 'Correct: ANSI/SPARC has three levels.

Why other options are incorrect: Option B: Three levels exist. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('047a8bab-bef8-5ed9-b4e1-f124317fb04f', 'b9d057cc-3dff-5c63-b8f7-4b4a1d5b72bf', 'Correct: Cardinality defines relationship counts.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('7fcdfd64-cc8c-5cd6-be8a-29aac290b9af', '80365133-cb9d-5296-a065-b18036bdb790', 'Correct: Surrogate keys are system-generated.

Why other options are incorrect: Option B: Natural keys come from data. | Option C: Foreign keys reference. | Option D: Indexes speed access.'),
('901068a4-e66a-53a9-855a-4d65cebe79e4', '9093d104-0e03-531b-a195-2b84d55d5869', 'Correct: Three schemas separate views.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('e3d82fe3-2103-5cd7-a648-03ef5cb1766e', 'da724775-d0d8-5281-b262-0ccc04ec9c2b', 'Correct: Catalogs store metadata.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('7c83f07c-57cb-59ff-b6fd-6622190a4832', 'd5a7550c-13fc-59b5-9130-ea44dbee6869', 'Correct: Buffers aid performance; WAL ensures recovery.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('24af07a6-a986-51d0-a88a-3b9c2eb13b58', '00f2aae4-1d6c-5ecd-943c-44ecc7202f86', 'Correct: Schema changes affect data and apps.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('eaa6a4e5-2d86-5701-897b-8463cf7590ea', 'ef50fb18-9290-5785-8c53-4b7dd5dbc7fc', 'Correct: Metadata describes data.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('5bfa2fe7-7468-5ca7-82cb-21a23f75548c', '08ad342d-4da7-5df2-abf8-9e18e3b7bf37', 'Correct: Concurrency control preserves correctness.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('2ad3bd39-dca7-5018-b38a-53ef5e977381', '31d15b01-f890-57c7-b768-dcde86fc925a', 'Correct: Transactions are work units.

Why other options are incorrect: Option B: Tables are relations. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('77da4572-067c-58f3-af42-5484ff8b98b7', '8f6c6b6a-a871-58a2-ad2d-bc4d587c4059', 'Correct: Locks prevent conflicts.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('7419c43e-a7d7-5d31-b65f-32d3ad7bdad2', '8cfe453b-861d-5ae6-9386-474a8f264a6d', 'Correct: Exclusive locks allow one writer.

Why other options are incorrect: Option B: Multiple writers conflict. | Option C: Access is allowed. | Option D: Reads may be blocked.'),
('ee4f608b-3b47-5722-9c33-d8749c1da88c', '4d13f288-a89c-500f-ae7c-9af15fa7f903', 'Correct: Lost updates overwrite uncommitted changes.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('4be9709b-caf0-58f5-8a7d-c30fa7d2b27f', 'd75b92a0-62e3-566d-8db8-6085ed04ba2a', 'Correct: Dirty reads see uncommitted data.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('e8745016-c33e-5173-950a-15810568821b', 'e3561ddc-eae6-5cac-a78b-ef870435e4e8', 'Correct: Wait-for graphs detect deadlocks.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('6fff69e9-2849-5ade-915b-71245f2084ff', 'ebb65c9f-3ec8-55ee-a055-ceaf15139d15', 'Correct: Timestamps mark transaction start.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('d13a8d4b-2941-59ee-a074-a5e5f340025f', '2592f940-19bc-5cec-a5f3-f5fa65e7fa44', 'Correct: Granularity is lock size.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS is styling. | Option D: Network speed is separate.'),
('4293ee85-c69e-5a42-a16d-2efdf79db7ed', '4181f6a0-c8e8-5beb-88d1-5c1153796c6d', 'Correct: Concurrency means simultaneous transactions.

Why other options are incorrect: Option B: Single execution is serial. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('a18b33b8-d833-520b-8c6c-4a43c33da377', 'd0614de8-bf3a-5109-b10d-5f6d20836554', 'Correct: Lock managers control locks.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('ec9baf1e-38a5-5648-92bd-a5b0c23f6296', 'b1649ab3-6698-5815-8f37-ec73b8bdaff1', 'Correct: 2PL uses growing and shrinking.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling/routing are separate. | Option D: Read/write are operations.'),
('62395df0-61b8-59d5-a6b7-acfd35495a6a', 'ef415799-fc33-5e93-8a6a-62322a321ba8', 'Correct: Deadlocks are circular lock waits.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('9f670b5b-6ab5-56c2-a51b-21f7a1b51b64', '7a2a27f7-bd64-5152-be00-ce4d42bd4eec', 'Correct: Shared locks allow readers.

Why other options are incorrect: Option B: Writers need exclusive locks. | Option C: Access is allowed. | Option D: Encryption is separate.'),
('80a02545-e09d-531c-bbe6-acaeaeca17ff', 'e7af365c-bddf-59d0-b141-d4ee1cd58a80', 'Correct: Phantom reads see new rows.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('9a032b6f-67fb-56a4-aaee-3db0b430c073', 'f378a7e0-1f3d-564b-b383-80bad9b36efc', 'Correct: Strict 2PL avoids cascading rollbacks.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('d80f397b-3e27-5b95-8bad-d32e329a6550', '786e6a84-5d79-5e57-8292-89237dfd90f4', 'Correct: Non-repeatable reads see changed rows.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('4cdb2f99-f1de-51fa-9beb-ae6da23415a7', 'afefbd19-9845-5e01-b771-fed46bc7689d', 'Correct: Wait-die prevents deadlocks.

Why other options are incorrect: Option B: Wait-for graph detects. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('ddcfd458-478b-5633-a83c-5b0fc878b183', '659b45c1-ca6d-5763-acb8-ecaab03b8fa4', 'Correct: Serializability preserves correctness.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('c5b10c73-181e-5fe5-9212-b05f0e54de90', '0631768e-780f-5de1-b690-89761eedaf10', 'Correct: Timestamp ordering avoids locks.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('82930ff4-e196-5204-af00-ea0ed7fa7b58', 'c30b2da8-2ac3-51f3-b856-057e7753d2ed', 'Correct: Low conflict favors optimistic methods.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('f21d4630-b5ae-5317-9d9a-3aec8985bc76', '4382fc83-5052-5443-a7c3-bd43aa85c493', 'Correct: MVCC reduces blocking.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('b71dee86-3f19-52f2-b4a7-084799b5602d', '7fa5c8c7-1249-5c8c-ad2a-ea012ca3fa10', 'Correct: Escalation reduces overhead.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('3ce597c6-fe2f-581f-9166-60cec60bc634', '1eb8fce5-3696-5006-8d87-4fdfb96b4514', 'Correct: Snapshot isolation reduces contention.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('5ff1cf48-91a8-5b3c-a182-69ddc1e4baf5', '65227788-0392-505f-9d6f-1d28dc4c66d2', 'Correct: Servers process queries.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('51870849-82c5-523c-9f90-055a64ed3846', '214d14b5-8b7f-5b7e-aeeb-72614fbb1a9f', 'Correct: Clients send requests.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('b40bd4b2-0e83-528e-8bac-cdca2ede0518', '48a68bc5-9cdc-5a44-b021-524f65defdfd', 'Correct: Pools reuse connections.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('6323a7a5-d82e-5c35-bfbc-1ca0af9b0ae1', 'a069f128-b51b-5396-9ea0-31ff50896f92', 'Correct: Parsers check syntax.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('169b6640-73fd-5b08-9afc-095b9359d500', '02091cd1-7f28-56d9-a75f-d9fd54bfab82', 'Correct: Three-tier separates presentation, logic, data.

Why other options are incorrect: Option B: Three tiers exist. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('18fc41ad-3c6c-5eca-8724-da5e0604a5c4', '178ab1b7-f2a6-523f-9b95-4a388775831a', 'Correct: Thin clients depend on servers.

Why other options are incorrect: Option B: Local storage is fat client. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('41e82fd1-0122-5a61-a1aa-f32f2b240bdb', 'aea85965-1976-5dc2-a65d-f78a1e2950aa', 'Correct: Proxies route queries.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: CPUs are hardware.'),
('3143fbbc-0533-5218-b307-fd6e78ce3936', '99a3bab4-836a-5865-8ab7-b21e1e97d1e8', 'Correct: Primary handles writes.

Why other options are incorrect: Option B: Replicas read. | Option C: Cables are hardware. | Option D: CSS rules style.'),
('50f685bc-178c-5174-ab62-81bb8a8bb6e1', '977ca6af-c333-5d9a-a444-d12ef291b5e0', 'Correct: Fat clients process locally.

Why other options are incorrect: Option B: Thin clients rely on servers. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('6ca29c6d-dd4e-5e5e-8561-b9005d992b75', 'cec34366-0dfb-599c-b1b2-b6d527fa56b2', 'Correct: Drivers connect apps to DBs.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('7acb19c3-effb-5463-853e-69e8455ef79b', '9bc5c12b-ea1f-5c5b-b0e9-c7034c775ef1', 'Correct: Shared-disk uses common storage.

Why other options are incorrect: Option B: That is shared-nothing. | Option C: Storage is used. | Option D: Encryption remains.'),
('7a8d0b18-90eb-53f9-93d0-092699aa8dff', '1d986825-f38b-5b14-ab21-ce1764942921', 'Correct: Parallel systems improve throughput.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('05c5ae1a-6982-56ec-8a0b-4835f6216c06', '2d76a2db-8847-59d1-b5d7-6028ae4ff3f6', 'Correct: Middleware coordinates access.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('05bc5864-da31-5ada-9b24-8f12348a61f8', '508436e2-66b1-51ac-8048-ea27e339ad44', 'Correct: Replicas handle reads.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('df0bf3f7-e1f8-51a1-b8ed-39cb379b662e', 'b93152ca-83af-5a79-ab33-8eb17047e2e2', 'Correct: Shared-nothing uses private resources.

Why other options are incorrect: Option B: Shared-disk shares storage. | Option C: Nodes exist. | Option D: Encryption remains.'),
('12ae66e7-3cfc-59f1-9b09-ae48c71aa867', '75215afc-a7ed-55ad-a7f0-7d0e3ae59d5e', 'Correct: Independent nodes scale out.

Why other options are incorrect: Option B: Encryption is security. | Option C: Nodes remain. | Option D: Queries remain.'),
('0e93a1b5-20cc-557b-8e86-54d7e4386353', '44ddb264-631d-52e2-8304-8b31871cd692', 'Correct: Caching reduces latency.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('eecb4419-4a81-5f96-aeba-564e420b4ddc', '0c31d636-1dd3-5eae-99e6-1c83a8e1e378', 'Correct: Partitioning enables parallel execution.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('95a4047f-53dc-5457-9aaa-e53252cabaa7', '24ba63d1-10c7-5df9-81c6-6b6f4805be01', 'Correct: Multiplexing shares connections.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('49534777-484b-5b3d-9010-52c16301fd64', '363f0a75-b328-50bd-a5a8-f937c062c930', 'Correct: Recovery restores consistency.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('b4819354-f558-5a0f-bd3e-238bc97fa999', 'da35df19-b689-52ee-b8a3-b875ba93d49d', 'Correct: Logs record changes.

Why other options are incorrect: Option B: CSS is styling. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('a04fff80-d5f7-5a88-bda9-5b50d3864ff5', '5348f99e-29b2-5da4-a502-70fc6de05503', 'Correct: Checkpoints record states.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('cfd7b3d1-b24d-5f60-8160-671cb73e5c0e', '8c974501-4be8-5359-8b23-ccbb456fa11f', 'Correct: Recovery restores consistency.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('a71ce1fc-1ca6-5b8b-9602-8a246374ea04', 'ae628fe8-a587-549a-a9ad-11d6f9dfc29d', 'Correct: Fuzzy checkpoints reduce recovery work.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('38571d66-70df-5942-ae20-7ffd37cd2d11', '727b42db-40e1-5fb5-99a3-387467ac37b2', 'Correct: Logs support recovery.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('d0b94325-1564-5662-aa82-ce366bb1037c', '1e2866f0-3b9d-5222-aa26-e762f94d9c61', 'Correct: Stable storage persists.

Why other options are incorrect: Option B: Volatile loses data. | Option C: Registers are hardware. | Option D: CSS rules style.'),
('4e7e7f0a-6302-5164-a89a-d783556a9863', 'fe9ae69e-1028-5ccf-90b5-f63045f95cd1', 'Correct: Backups enable restoration.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('0a39486e-b2f3-54a8-b3a7-dbe2d32c7c99', '08723964-9daf-5559-b0a5-96cb72db0bf6', 'Correct: Full backups copy all data.

Why other options are incorrect: Option B: Incremental copies changes. | Option C: Logs are separate. | Option D: Indexes are separate.'),
('bf9c13ce-563a-5dd4-9615-78b24b0c4cd7', '10ea4d52-230f-5fcf-8a06-006f05fd3ed6', 'Correct: Undo reverts uncommitted work.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('052fa3ef-e11d-55f1-bcfd-fb34eb59e00a', '1d32a54f-68c7-5f21-a06c-661fd8d5ecba', 'Correct: Redo reapplies committed work.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('d9d7011d-be8e-5ab9-a58a-a21a20178b48', 'f626837c-17ab-53aa-af94-9cc853ca350b', 'Correct: ARIES uses analysis, redo, undo.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('67a68472-817e-5786-84e9-1bcca2f1e9a1', '786d6b24-8cd5-561f-92b6-ee08eb6911b1', 'Correct: Media recovery uses backups/logs.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('9729f716-3d8d-571c-8784-81e28cd94e7c', '7053531a-5446-5246-a767-66b6a974b3ee', 'Correct: WAL ensures recoverability.

Why other options are incorrect: Option B: Encryption is security. | Option C: Logs remain. | Option D: Recovery remains.'),
('f8a03bd9-894c-5711-9bf1-62b9718874c4', '9dc5ce34-8063-5139-93df-816170368207', 'Correct: Shadow paging supports atomicity.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('8c0c30a2-eeb3-5f1c-98ac-eb8aabd0c7b6', 'c17f6fa0-7965-5ff3-a3be-691d0ad5c144', 'Correct: CLRs track undo actions.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('322deeee-825e-56d4-8cee-3922ca7f67bf', 'c048ac6b-5303-5b1a-a6e7-a3ae9727c9aa', 'Correct: Group commit reduces flush cost.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('3995f361-5ebb-5b3e-a430-92685ce7c8e8', '7f5f0016-18d5-5821-ad92-1f7802c4bead', 'Correct: Models define structure.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('23d0175f-d668-5668-9d56-453d26dde9a0', '2b1050ac-be54-5c5f-8473-e711d6ec6645', 'Correct: Relational uses tables.

Why other options are incorrect: Option B: Graphs are graph model. | Option C: Documents are document model. | Option D: Key-value is a different model.'),
('07ecfe84-019a-543d-9051-550cd9a0f196', 'fac5939b-f191-5b29-a9d8-5f0699b7a749', 'Correct: ER models support conceptual design.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('9440fc2b-5a04-5b97-8594-4613265bfbe6', '72b4ddb9-83ed-55c4-8682-d8a583814b6a', 'Correct: Network models use records/links.

Why other options are incorrect: Option B: Tables are relational. | Option C: Documents are document model. | Option D: Graphs are graph model.'),
('8d261ad0-a6a7-571f-b992-2ff19983d4de', 'c922085f-e407-56a1-9044-f7eca38bbc9a', 'Correct: Hierarchical models use trees.

Why other options are incorrect: Option B: Tables are relational. | Option C: Graphs are graph model. | Option D: Documents are document model.'),
('a1f924ad-5105-535e-b61c-cc1295ce7e41', '15f9d070-92d3-509e-a286-e746b4d36398', 'Correct: Weak entities depend on strong entities.

Why other options are incorrect: Option B: Routes are networking. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('6b8104bf-e599-55b0-a8ae-92a7ed3999d2', '5ae46dad-453d-56b5-bf76-c8061924dd7a', 'Correct: Multi-valued attributes hold many values.

Why other options are incorrect: Option B: Single-valued holds one. | Option C: Attributes have values. | Option D: Encryption is security.'),
('3a6e89d3-01e4-5ade-b7fb-830056884995', '35f7919c-cdb4-5c6b-ba3c-a44cc25b45a0', 'Correct: Entity sets group entities.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('de89d4b1-aa23-56c0-85d7-da876a93ea64', 'b890550b-f6be-5dfc-a675-bf60cadda386', 'Correct: Derived attributes are computed.

Why other options are incorrect: Option B: Stored attributes are base. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('510e8035-19a1-5dc8-8668-7d7cc33567fb', 'e2bbaaf4-3f34-5230-b4f6-c3f86f9c693f', 'Correct: Document models store documents.

Why other options are incorrect: Option B: Tables are relational. | Option C: Graphs are graph model. | Option D: Key-value is different.'),
('87f5b0f6-1aad-5e89-a730-e1fb82fa5808', '5b76ef3e-c02c-5bb7-9c6d-5e71e553b395', 'Correct: Entities are objects.

Why other options are incorrect: Option B: Routes are networking. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('de0e5a0b-2998-5446-8ce4-1e1a9283ff0e', 'eb0580c0-eb9e-5fb0-9901-b97f265a171c', 'Correct: ER relationships link entities.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('e4705e05-60a6-5b96-8608-0a9a411bdb39', '8b38c17f-9095-51e9-a33c-1528e53de39a', 'Correct: Specialization creates subtypes.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('346907df-d9ec-5d51-b4ca-4014ccac92f4', 'be81588b-bfef-5c1c-bc6f-ed3753cf5219', 'Correct: NoSQL offers flexibility and scale.

Why other options are incorrect: Option B: Encryption is security. | Option C: Queries remain. | Option D: Indexes remain.'),
('c801483c-d78c-5d54-a063-cde894720eee', '78eea81e-d6b1-568c-aff7-8cb6d5053057', 'Correct: OO models represent complex objects.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('7bde28a8-02cc-5f8b-b2ab-9c0739608999', '8dc8d0bf-224c-5197-9006-2020325b51f0', 'Correct: Relational offers guarantees and tooling.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('ae986795-d3e5-54ef-b7a8-a7c8c07b1c98', '7abdec61-14ed-53cf-a2f1-e7544c21104a', 'Correct: ER diagrams clarify design.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('9c91bcca-03a4-5345-89e3-a456c16dd37a', '44d1425c-b801-5858-8d08-684bad0e5109', 'Correct: Object-relational supports complex types.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('00771bb6-c871-55d7-be4f-2a92e5d3f618', 'c907dbc9-d244-5287-9727-0af694cca2b5', 'Correct: Indexes speed retrieval.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('2e4f1922-4585-5c45-a7b7-9ef52c2221e8', '103d2a94-f113-5f50-a82e-70f795bfd360', 'Correct: B+ trees support efficient queries.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('c6b82b87-5c3c-5eb7-911c-a3c26ebc5850', '9c88e2dc-965a-59b7-974e-8453b7abd742', 'Correct: Hash indexes excel at equality.

Why other options are incorrect: Option B: Range queries favor trees. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('a5750d82-f5b7-573d-93b4-f28db016586c', 'e9c4eb53-5ff9-5fbe-a0fb-98b84a337aaa', 'Correct: Dense indexes cover every key.

Why other options are incorrect: Option B: Sparse indexes cover some keys. | Option C: Entries exist. | Option D: Encryption is separate.'),
('218feea4-87de-51bc-9a24-19abcb9b7188', '85e22015-3a15-5c0f-888e-c467bf36563a', 'Correct: Sparse indexes cover some keys.

Why other options are incorrect: Option B: Every key is a dense index. | Option C: Entries exist. | Option D: Encryption is separate.'),
('74c34c1f-0dd0-516a-a93d-0c52b5e5f172', '8fea909c-3ade-5c98-891d-5b9dc8251a06', 'Correct: Bitmap indexes suit low cardinality.

Why other options are incorrect: Option B: High cardinality favors trees. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('0f988b7e-ba83-5cb0-89b1-abac72155b57', 'ad02dbcf-e21c-50c0-9a66-c675dd7c3e1a', 'Correct: File org defines storage layout.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('19a84ef0-44bb-5200-8558-751a701956be', '6798ef2a-0461-578d-b3f4-48ee6c2a9d92', 'Correct: Indexes reduce search time.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('7f06e3c9-87e1-594d-9a55-d81c56c679b7', '8811f365-328e-5d3d-a7bb-8ab2985f30f9', 'Correct: B-trees keep sorted order.

Why other options are incorrect: Option B: Random order is not B-tree. | Option C: Encryption is security. | Option D: CSS is styling.'),
('fed51149-ee69-5952-8bd1-3cd539abd985', '8f1850f2-1141-593c-819c-47f05bb192a5', 'Correct: Clustered indexes define order.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('a744acd7-ea9f-5c03-b932-bad31c7944d2', 'f34f96bd-dc40-5601-8353-677faeb06776', 'Correct: Secondary indexes use other attributes.

Why other options are incorrect: Option B: Primary key index is clustered. | Option C: Routes are networking. | Option D: CSS rules style.'),
('047c190e-a7d2-58b6-96f3-725c82e2dea6', 'ecac4dcb-6e22-5648-b153-9acaf8f28275', 'Correct: Covering indexes avoid table lookups.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('413224ee-da39-5281-b05e-0207f3c98cd3', '16a716f5-4788-5252-aa5b-30f2f1cfda44', 'Correct: Composite indexes use multiple columns.

Why other options are incorrect: Option B: Single-column indexes exist. | Option C: Columns are required. | Option D: Encryption is security.'),
('77f7695c-c58f-58a2-80e1-5aecbedc1704', '6f0fdffc-c817-53b1-840d-0f3e0d09d4aa', 'Correct: Covering indexes enable index-only scans.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('8b7647f9-ceae-5bd6-9e0d-193b168d3f59', 'dc4759ed-344f-5e0d-98de-c45f0dd4d5a4', 'Correct: Indexes add write cost.

Why other options are incorrect: Option B: Encryption is security. | Option C: Queries remain. | Option D: Storage remains.'),
('1bd3c5fb-0f07-5108-ae8f-ef6886a65a62', '6e625686-0d88-5440-ab28-c6aef1cfdd29', 'Correct: Selectivity affects index value.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('bb188f21-0519-586e-9370-4b3a5d15eda0', 'c3b842d7-4e2a-5eb7-8d9f-187c1d8d11a9', 'Correct: Fragmentation increases I/O.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('7dfa41f6-84c6-53c7-81e7-661d3d5db04f', 'aa0307a4-5d25-55b3-8113-1f29672cc5c1', 'Correct: Relations have attributes and tuples.

Why other options are incorrect: Option B: Tuples are also present. | Option C: Attributes are also present. | Option D: Indexes are separate.'),
('64f023e3-fea7-5f6d-84e8-6dd15657565d', 'c2c4ebb0-204e-5cca-8527-4a10fc383fc9', 'Correct: Candidate keys uniquely identify tuples.

Why other options are incorrect: Option B: Routes are networking. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('22504035-588d-56f3-9a1b-3f789af1b25e', '45c352fe-0847-5c66-9011-91f7adbc2117', 'Correct: Superkeys uniquely identify tuples.

Why other options are incorrect: Option B: Routes are networking. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('b75fcb0b-5668-5066-8255-d4039b550c40', '777cc107-6b27-5b3c-ba67-7245269746f3', 'Correct: Domains define allowed values.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.')
ON CONFLICT (question_id) DO UPDATE SET
  correct_option_id = EXCLUDED.correct_option_id,
  curated_explanation = EXCLUDED.curated_explanation;

INSERT INTO question_answer_keys (question_id, correct_option_id, curated_explanation)
VALUES
('78ccbdd5-9f59-53c7-a7dd-8183c53bad72', 'add06a70-1b15-5a44-b474-c548e1aee428', 'Correct: Schemas define name and attributes.

Why other options are incorrect: Option B: Data is separate from schema. | Option C: Indexes are separate. | Option D: Encryption is security.'),
('0fc86a03-35d0-5de7-aa3b-98aaa85cd6c2', '575b3ab0-bee9-5386-8289-9b59b6ac29d0', 'Correct: Relational stores tables.

Why other options are incorrect: Option B: Files are storage. | Option C: Graphs are graph model. | Option D: Documents are document model.'),
('8cd79f0b-4812-58a2-b038-6cf22fa0004e', '2b01ce3b-8920-54fe-bef7-5a2d18986acc', 'Correct: Alternate keys are non-primary candidates.

Why other options are incorrect: Option B: Primary key is chosen. | Option C: Foreign keys reference. | Option D: Indexes speed access.'),
('09836233-c6ac-501a-9055-cce58349f500', '0b7096da-2ffa-5710-ae8f-1b517774ca14', 'Correct: Relations are tables.

Why other options are incorrect: Option B: Routes are networking. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('047bf6a8-40c5-5ef5-afe9-83bd79f11e0f', '89c9449d-0899-5e7d-8b57-3a7b338560de', 'Correct: Foreign keys reference primary keys.

Why other options are incorrect: Option B: CSS rules style. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('ac243c1c-b42f-598e-84b3-ea176ea1b9ec', 'f761d791-e9f9-5403-a3d9-2c12eae5a80c', 'Correct: Referential integrity enforces valid references.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('07c344d0-3717-5787-8c4e-035016fddbfa', 'a7c4a231-3844-5a43-ac54-f93ded953006', 'Correct: Composite keys use multiple attributes.

Why other options are incorrect: Option B: Single attributes are simple keys. | Option C: Keys have attributes. | Option D: Foreign keys are separate.'),
('fc27c468-05d9-5925-9bf2-381c74878f01', 'd4253999-7368-59d3-9880-fd6f7c2a7185', 'Correct: Lossless joins preserve data.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('e9fae6ad-c890-50f0-bba8-6dc17e4f5e56', '124b8a59-34b4-5f95-8507-b29297a20ac4', 'Correct: Join dependency relates to 5NF.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('7d300727-4134-5853-9875-f0aa062bcd8c', '0eb9a2e1-f911-588f-ae68-6da7ea3d5f89', 'Correct: Normalization reduces anomalies.

Why other options are incorrect: Option B: Encryption is security. | Option C: Keys remain. | Option D: Queries remain.'),
('a9ae53b6-4ea8-5ae1-9f55-6c442d723f50', 'b6f378fc-b096-5b01-bf38-d739667c5520', 'Correct: Constraints enforce validity.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('9329d4e4-901b-5a0e-b81e-b41da1e13389', '9dce1873-aa54-5104-aa9e-c3c7f44d22df', 'Correct: Foreign keys enforce references.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('571800f1-11a8-5805-991e-17be22cc071c', '8a28a705-86e4-56dc-87c2-505760cd93d2', 'Correct: Domain integrity enforces valid values.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('d5d1cb3b-0d32-55ff-ba61-ec7d54fb4cf8', 'e3aedac1-8ad8-5f33-84b0-8f346b87b54a', 'Correct: Processing creates plans.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('e6407fc0-9aa6-5989-b721-eb05bb69df34', '1e562ac3-7e99-5d5d-8d0a-9b0d1ed1c7d2', 'Correct: Optimization picks efficient plans.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('97564920-482e-510c-8285-de3c839224dd', '312a13b4-0745-5de5-8c4f-14dd066c899c', 'Correct: Joins combine rows.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('3306ec7d-6d7c-573b-9722-485c26e200c5', '3c208ef3-c3e6-5701-a0cd-5e724457345a', 'Correct: Sort-merge suits sorted inputs.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('988e4042-c401-5244-8f06-6af4ab62520f', 'b2835194-2019-500b-b089-3e224019b9b4', 'Correct: Nested loops compare row pairs.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('0cc1398c-b9ca-5770-84f3-1c1a51db3116', '86bacfe9-66bc-55f3-90fb-c53e6dcba7d2', 'Correct: Plans define execution steps.

Why other options are incorrect: Option B: Routes are networking. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('8926ad82-fa4b-595b-b945-8f4de63648c9', '426b077f-8d0c-5b54-89b9-f08227ff9f6c', 'Correct: Full scans read all rows.

Why other options are incorrect: Option B: Indexes read indexed rows. | Option C: Rows are read. | Option D: Encryption is security.'),
('0ec2289d-25ca-5868-a28e-d9bbdf6d41f7', '443aee6e-a303-5327-add6-7cb2302ec6c3', 'Correct: Optimization improves efficiency.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('bb432b90-6c88-56f7-9e4b-29513b019ccd', 'f8813dbb-1993-52ee-bb63-47f50f44e439', 'Correct: Plans show query execution.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('e8ba35a6-1df9-537e-a485-1487536ab2cf', 'eaf34e67-3989-5660-876f-cb9043b96355', 'Correct: Plans describe execution steps.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('04f14241-b863-53ed-aded-4b689c9235c2', '08ae9eb3-4d46-5f3b-a1b2-cdc84c16b498', 'Correct: Hash joins suit equality.

Why other options are incorrect: Option B: Range joins favor other methods. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('09f024d5-f0a1-5d88-a166-42aa0a0cf502', '7b4d647f-96ab-5980-8f59-50e51c3a484a', 'Correct: Early selections reduce intermediates.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('4fbe908f-4157-5270-8038-35d38e1dce89', '378610fa-ff3b-5e95-861d-d7f6e542ff40', 'Correct: Cost-based uses stats.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('7f739112-af9b-5a74-8b6b-7343cda6edd0', '7a927bb2-c99f-512f-89e2-f4e2ea598dbe', 'Correct: Statistics guide cost estimates.

Why other options are incorrect: Option B: Encryption is security. | Option C: Indexes remain. | Option D: Queries remain.'),
('2bffa6c1-770e-5bfc-92d2-feb18ac61543', '93176431-bfb5-5a0a-a67a-62e65b53dee0', 'Correct: Stale stats mislead optimizers.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('a045d483-de68-5a39-bb64-619a4b070d1a', '9ee19efd-e68d-5b29-bdc9-dbcb10a86213', 'Correct: Join order affects intermediate sizes.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('43cdf824-da2b-582a-881d-9724c86bfdeb', '269e1574-f88c-56bc-9b66-9fcbf3fbe5b1', 'Correct: Relational algebra queries relations.

Why other options are incorrect: Option B: CSS is styling. | Option C: Protocols govern communication. | Option D: Instructions are hardware.'),
('e4667d42-b88e-584f-8af5-393e7b4f10b5', '923e0d48-5ec0-52e0-859a-b7daf8c6926e', 'Correct: Selection filters rows.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('0bbb4a7e-bbd4-57bb-8acf-e5ab75347160', '9fdc8845-1ea2-5e45-9c38-7174c11e9546', 'Correct: Union combines rows.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('b1d3a801-a45e-58a5-b74e-5062c7d62b93', '550b8ccf-5ab6-54f2-9ac5-b79bd821e3c8', 'Correct: Difference removes shared rows.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('3afd4733-beb7-5bf4-a1d8-09eea6c49757', 'eecd14b4-6282-5ef9-9795-ca30196c9b2a', 'Correct: Cartesian product pairs all rows.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('ac3d0917-eda6-52fc-91d5-50db53283422', '2547edbc-bdb6-5903-94bf-107dddac03e5', 'Correct: Rename changes names.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('4da1cead-8408-53f3-9abe-0c40599c1b61', 'bb94db81-74b3-5e53-8c9d-8dd63044e4c5', 'Correct: Selection filters rows.

Why other options are incorrect: Option B: Projection selects columns. | Option C: Tables are relations. | Option D: Indexes speed access.'),
('3293dba4-ff1c-58e0-889c-24b9190abb4f', '196e08d0-e29c-500e-bde2-c72f0a13e8ef', 'Correct: Projection selects columns.

Why other options are incorrect: Option B: Selection filters rows. | Option C: Tables are relations. | Option D: Indexes speed access.'),
('5fb37be8-60dc-5529-94e2-abbbb5b6548c', 'ca91e5f0-d2ee-5085-8a78-2e3b16f39cff', 'Correct: Projection selects columns.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('d17fee8e-d367-5379-b774-c030bc509ffe', '07959f3d-6258-5097-8e28-32abb2365748', 'Correct: Natural joins use common attributes.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('a962d52e-add2-5810-b822-72206fea8c99', '11a87830-d5da-5516-b7e1-d1fea9ba5fbb', 'Correct: Theta joins allow arbitrary conditions.

Why other options are incorrect: Option B: Equi-join uses equality. | Option C: A condition is required. | Option D: Encryption is security.'),
('4a8ce156-9b56-5220-8cab-dddc6885f833', '50e6e71d-fec0-5678-9853-1e60740b1b18', 'Correct: Division handles ''all'' queries.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('fe0b5cd1-6a2c-5c9b-9998-5f2e4065437a', 'c6c97063-8232-5bae-8143-d5d4155e562d', 'Correct: Equi-joins use equality.

Why other options are incorrect: Option B: Theta joins allow inequalities. | Option C: Conditions are required. | Option D: Encryption is security.'),
('4d8cbc2a-cc58-5d47-87a0-393c4c2ac777', 'dfe9f1c4-efcc-5600-8181-dccf71a6760a', 'Correct: Calculus specifies results.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('0f820300-8060-5c3b-8bf2-1b95b06b0e35', '68691e6f-e5ae-52e3-b8a3-de619ef5bead', 'Correct: Algebra enables transformations.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('3a2f5273-5beb-57ec-9f7d-9f18c66a7a9d', '6f822f4e-8b93-59a4-8980-95643da83708', 'Correct: Calculus is declarative.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('cd0ce232-fe46-54cd-b9cf-00d59736b34d', 'ce34ae68-2b4f-55ce-8ae4-9535ad55bcc3', 'Correct: Database security protects data.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('5c6cb080-f5c9-5445-b1cd-a174d19f155e', '548dd581-2594-5ba2-91b0-285be377df11', 'Correct: Access control governs data access.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('22f86648-426c-5fbc-9a9e-223b029ed2b0', '5274d620-b07b-55b4-ad70-9ad3ae0e6ced', 'Correct: RBAC uses roles.

Why other options are incorrect: Option B: Random is unsafe. | Option C: Password length is not a role. | Option D: Network speed is separate.'),
('f6a6ea15-6566-59a9-ad1b-0b5e99664eac', '3de43e20-2493-5fd4-9b1f-6665293600c3', 'Correct: Views can limit columns.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('b46dcc14-4328-52b1-9b6a-99ff655c9309', 'e93e7770-7062-5cf5-816c-6ef8f767b51b', 'Correct: Authentication verifies identity.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('f5d1de05-bc41-5811-85ca-a5c1c6daf463', '748b4d63-c897-5055-a9eb-7b31b21e6bb6', 'Correct: Authorization defines permissions.

Why other options are incorrect: Option B: Identity is authentication. | Option C: Network speed is separate. | Option D: CSS is styling.'),
('78a2a3e7-3c4d-5190-8431-cdbabe23b1cc', 'e56204a7-09f9-5b73-8dcf-252927cceb8b', 'Correct: Encryption hides data.

Why other options are incorrect: Option B: Styling is CSS. | Option C: Routing is networking. | Option D: CSS is styling.'),
('8cdb7aed-76ed-5c46-82ba-333819ed79b9', '4fd64ddb-d208-5837-8d02-400cd77360ed', 'Correct: Password policies strengthen auth.

Why other options are incorrect: Option B: CSS is styling. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('214d1f73-f4eb-5eab-a034-40e669f49fbd', '358dc296-ea91-5cd6-a622-3631617e4705', 'Correct: Parameterization prevents injection.

Why other options are incorrect: Option B: CSS is styling. | Option C: Fonts are presentation. | Option D: Compression is media.'),
('a9b1859c-4d9b-5903-b8d8-7cfe0df06568', '9becc9fd-ea28-58a8-81ca-94c2532f784c', 'Correct: Auditing records activity.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('54e5c6c5-9544-595f-80e4-a366287941bf', 'a66ef178-43f8-5b59-9e58-bb2e35cb7ee9', 'Correct: Masking hides sensitive data.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('dc912149-5fbd-56b3-8b99-e2abc0cd4d2e', 'cee70f19-fe9b-59b4-8416-6fb262deadca', 'Correct: Row-level security filters rows.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('00cb416f-9a41-5afb-8852-256c2fd80a02', '6baaecda-b375-524d-8f1a-3f6b9e038b12', 'Correct: Encryption at rest protects stored data.

Why other options are incorrect: Option B: CSS is styling. | Option C: Authentication remains. | Option D: TLS remains.'),
('2bf67e25-4e80-55a6-acbb-21407d5ffbb4', '16a761d2-b045-51cb-a077-5146ac5e650c', 'Correct: Least privilege limits impact.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('7d5f5bc6-8b52-55c2-a4a4-8a4d003b7a32', '5a545744-195d-5181-98fe-1e20c93fa7ce', 'Correct: Monitoring detects threats.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('0c550b33-77b9-5635-9510-3cb76048e52a', '02d044a4-18a2-5c82-b7db-92151b9d478c', 'Correct: Column encryption protects fields.

Why other options are incorrect: Option B: CSS is styling. | Option C: Tables remain. | Option D: Queries remain.'),
('857fd535-862f-54d1-9651-d9c76c8484cd', '8707caf3-10be-51f6-8f8a-1c0a13c43486', 'Correct: SQL queries relational data.

Why other options are incorrect: Option B: Styling is CSS. | Option C: Routing is networking. | Option D: Encryption is TLS.'),
('db099452-d594-5d76-8654-c5382f07d549', 'e0721b48-abda-5384-83e6-f39c033a8b3b', 'Correct: SELECT retrieves data.

Why other options are incorrect: Option B: DROP deletes tables. | Option C: Encryption is separate. | Option D: Routing is networking.'),
('547d3679-040b-5a59-b5b7-f0cd52bff1ca', '56df30bf-0208-59e4-b143-22a469eee762', 'Correct: INSERT adds rows.

Why other options are incorrect: Option B: DELETE removes rows. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('94372d86-0a0d-5e11-807b-f01bd9d71774', '75167a1a-e8a9-518d-8d28-8c8a9ec8a591', 'Correct: UPDATE modifies rows.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('5a44258b-741b-577d-93bd-bc9fbd795863', '2afaa498-7e24-5576-a1c5-0c3ae52f2a88', 'Correct: DELETE removes rows.

Why other options are incorrect: Option B: INSERT adds rows. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('c2687fce-aa0f-5015-ad9c-a721ef3dd8fe', 'f5934570-f43b-53e7-a4c9-61b1ca63f386', 'Correct: CREATE TABLE defines tables.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('eaf01455-0c83-5315-a107-4c1f4cb6eec4', 'e1faf5c3-b7e0-5238-a4fb-0b101fab5e21', 'Correct: Joins combine rows.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('eba23e02-2dd1-5d17-96e5-c144d030b85f', '673e36cc-4c80-5d18-8eda-5a21ffe252e0', 'Correct: Foreign keys enforce referential integrity.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('f687c769-d6c4-5d48-91b8-cc570973a06a', '2e507e70-91df-5b01-bd0d-55c18d05051c', 'Correct: SQL is declarative.

Why other options are incorrect: Option B: Procedural is different. | Option C: Markup is HTML. | Option D: Styling is CSS.'),
('a2e987e5-a493-518d-b592-e1df8bf90230', '63229914-920f-5064-bc70-bac3f9197fdc', 'Correct: Subqueries nest inside queries.

Why other options are incorrect: Option B: Routes are networking. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('57e86704-0f0a-5712-bf6d-6f8413efed77', 'ca8f8ca7-d8a8-56b6-9bd1-d5671bf29f81', 'Correct: SQL = Structured Query Language.

Why other options are incorrect: Option B: Not the acronym. | Option C: Not the acronym. | Option D: Not the acronym.'),
('63efb36a-28ef-5e6f-a95f-aa04f61d9d5f', '6941630b-e025-5210-97fa-f703eccdce9d', 'Correct: DISTINCT removes duplicates.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('6c5989af-8801-50e9-ab4b-ab1079257934', '0d7b77b0-0d60-5f94-838b-5262e78acd4c', 'Correct: COUNT returns row counts.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('e6666017-25e0-5bf1-a3a8-c013bb6ed56e', '394b6a63-28b3-567b-94b9-cde353400301', 'Correct: WHERE filters rows.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('ce9df784-7502-59fc-af38-b38f6b02dab0', '8385da5a-f303-510b-a47c-83bcca78b841', 'Correct: GROUP BY aggregates groups.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('61711b3a-e927-5e32-9f33-52c1fd130241', '90c859d6-6446-56ef-b807-346020b4b46e', 'Correct: ORDER BY sorts results.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('bf655263-a6e5-502c-83a5-245649690a7b', '10a1ba0d-e16e-579c-8eee-3d7b18d5d4a6', 'Correct: HAVING filters groups.

Why other options are incorrect: Option B: WHERE filters rows. | Option C: Encryption is security. | Option D: CSS rules style.'),
('6ed79892-ca1e-5d8a-afb9-e883eb5ca267', 'c2f6dbd7-b7bf-5278-9763-6ba4caef23e2', 'Correct: LEFT JOIN keeps left rows.

Why other options are incorrect: Option B: Inner join returns matches. | Option C: Right join returns right rows. | Option D: Encryption is security.'),
('956c9545-49ee-5f1e-bd7d-a0b6578b5b59', '29a69610-2584-5260-9b79-eeb2c3bf3d3b', 'Correct: NULL semantics affect results.

Why other options are incorrect: Option B: Encryption is separate. | Option C: Tables remain. | Option D: Queries remain.'),
('163dbd93-64de-56b2-96f9-5eca3883bac3', '704cd705-f2a4-5b60-8d84-e5ae80d80686', 'Correct: Indexes reduce scans.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('0e0682f4-c6f0-53c9-9f54-44bdfa3904f5', '4fc85f59-842f-58da-ae37-26859a7ab6e5', 'Correct: Correlated subqueries repeat per row.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('32c203a4-35a1-54f1-8728-8b3bfb3f0b0f', 'd14b4a8d-e3dc-5c02-9214-f02aff2ce584', 'Correct: Window functions preserve rows.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('69a09434-fbb3-553a-9935-8f6d2af933f8', 'a44070c3-471e-58e6-a382-7309af2cbded', 'Correct: Distributed databases span nodes.

Why other options are incorrect: Option B: Single files are not distributed. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('59d5b4ed-bbfd-501b-9558-fbedb98edf42', '92b3e2bf-22c2-500b-9d12-09dd50a875a1', 'Correct: Replication keeps copies.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('0aff10df-cc6d-5abd-b828-c24be7c47c14', 'd6af8cd7-72e4-59d9-9e14-639fe2594104', 'Correct: Distributed queries span nodes.

Why other options are incorrect: Option B: Multiple nodes are used. | Option C: Encryption is security. | Option D: CSS rules style.'),
('d4b03a3b-a90a-5271-a3a7-1fed3aae983f', 'ede4cfce-167d-5d68-ac9e-6e75a2f770d6', 'Correct: Coordinators manage commits.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('29a0469c-130b-598a-8fc1-488c715cdaa6', 'b4fb5919-a9a9-5279-933b-c26dea0906fd', 'Correct: Horizontal fragmentation splits rows.

Why other options are incorrect: Option B: Vertical splits columns. | Option C: Encryption is security. | Option D: CSS rules style.'),
('fece36fd-6e28-512f-9a40-f2f8fdc5ec9b', '3e7f121d-ba95-54e6-8536-ab2c8e9ea203', 'Correct: Replication boosts availability.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('a19a3b21-9bcf-5dd7-9e5f-19d92c80fb45', 'd3bf6b66-ddb9-540e-a187-05ffb5c26597', 'Correct: Distributed transactions span nodes.

Why other options are incorrect: Option B: Multiple nodes are used. | Option C: Encryption is security. | Option D: CSS rules style.'),
('173f19dd-1291-52bd-ad4b-123145b89677', 'b4de2d6c-8566-5726-a934-fc5305fe6a97', 'Correct: Distribution improves scalability.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('298a5687-7f27-5518-8b6c-0e9954f0c74e', '41318bd1-59ac-5b95-afb8-2633e807c655', 'Correct: Partitioning splits data.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('8c51982e-3f08-527a-9baa-daf12cff55a7', '4ff602d7-920a-55a7-bef8-29cc040667e7', 'Correct: Sharding partitions by key/range.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS classes style. | Option D: Routes are networking.'),
('33b9475e-30bd-56a8-bbb0-daca5a7de368', '1b719ef8-b98d-5549-bcc4-b0b3c92377b8', 'Correct: 2PC coordinates atomic commits.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('bf8ba25f-8627-59d7-b9ed-f6c72dc0ffbb', '824adaaa-9f3b-5b52-9cff-f34e91d3e326', 'Correct: Vertical fragmentation splits columns.

Why other options are incorrect: Option B: Horizontal splits rows. | Option C: Encryption is security. | Option D: CSS rules style.'),
('25211445-221d-5212-aa57-0cd7a419c364', '38705034-3f5a-5431-a4de-139aa0e2c632', 'Correct: Quorums need majority agreement.

Why other options are incorrect: Option B: One node is not a quorum. | Option C: Encryption is security. | Option D: CSS rules style.'),
('c8dee3a9-0826-5464-8dc8-ec713cc3d831', '16783876-a518-5658-a008-1ef68c030136', 'Correct: Distributed deadlocks span nodes.

Why other options are incorrect: Option B: Local deadlocks stay on one node. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('6d3d5360-fc0b-50e4-843b-1885c80903db', '57941f68-c006-56f3-9df2-3b62656d32da', 'Correct: CAP explains distributed trade-offs.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('f30c43ad-57ae-5de1-9968-70fc5293dd06', '86444114-55d2-5643-a4b3-bd237e183baf', 'Correct: Partitions disrupt communication.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('a4fda262-6dfc-5636-ae4f-662a1a6ef7d8', 'c80f0dfe-1d72-547c-a180-fa77cf754890', 'Correct: Distributed joins need data movement.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('04e4cf76-2249-5bb2-90a6-8a15db740694', '34a472f9-8336-5b28-83ca-87163e89974c', 'Correct: Views expose query results.

Why other options are incorrect: Option B: Routes are networking. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('8a2705b3-cd0f-5081-ab7d-8716d1c52f4b', '8ae3047f-34a8-5d9a-9d0a-ffbc3bd1f9ea', 'Correct: Procedures group SQL statements.

Why other options are incorrect: Option B: Cables are physical. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('c6ec5fec-8db4-594d-ad62-f04e5b06bb0d', 'ac83304b-c66a-554a-af77-afadd865c0fb', 'Correct: CTEs are temporary result sets.

Why other options are incorrect: Option B: Routes are networking. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('e1a23b8d-d8ea-5ebe-a1d5-9d5a58dc109a', '4c9eef2a-317f-5422-98f1-134b8763d6b7', 'Correct: Materialized views store results.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('0e77229a-f83c-5dad-a9b9-6c178d1f5c9b', '3495ba98-b123-5b0e-bd82-3937e2018ce3', 'Correct: Pivot rotates rows to columns.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('4df0296a-1b10-50b0-915f-5cf119f41f7d', 'a505711f-9709-562b-895f-023751c90c54', 'Correct: Cursors iterate rows.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('e2055010-e966-5e5e-bd9b-b04c7740594b', '72c13891-556f-502b-90af-77c790ac7162', 'Correct: Triggers run on events.

Why other options are incorrect: Option B: Triggers are automatic. | Option C: Triggers do run. | Option D: CSS is styling.'),
('47049b42-21d1-5880-be70-3ba47d3bbc4e', 'b08d83ff-44da-5f5d-9aa9-621bdc9d2af1', 'Correct: Stored functions return values.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('9102583f-f382-5333-a6ff-bfb7f61fd0b3', 'bee1a3b5-a550-5c26-b4d3-2b316380b156', 'Correct: Window functions use related rows.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('e7cf15e8-ea6c-5f30-91cb-3ecaa2ca087b', '15057926-2db1-5cc0-949f-216a3bb92ad8', 'Correct: Recursive CTEs handle hierarchies.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('6c7cd817-2cfb-51cd-a868-5ce6b094fb66', '5e575636-f6e4-5749-a276-3ef46278c99a', 'Correct: JSON path queries JSON.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('844ebfc3-ccc3-5845-b73f-f2627ddeddf9', '877630df-5cda-5a7e-9ad7-07d211eeb095', 'Correct: Triggers automate but can surprise.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('97e87d23-85cf-5c12-92b8-22fa535caa75', '39811cb4-ba81-5511-beb8-dc304922c7c6', 'Correct: Views limit exposure.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('b69c0bd8-cc75-5263-b13b-09298ef950c1', '2f3b88ad-1823-5c98-904d-9afcdddc172f', 'Correct: Materialized views speed aggregates.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('36919b3f-a974-57c3-8c1e-c70931b35359', '4d89bb11-05d1-5ff4-a7ed-ee2c921adc54', 'Correct: Recursive triggers risk infinite loops.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('85ed6954-be68-5f0d-bc59-2606ff42c60d', '848ba744-bb91-534e-9e72-adeee043c901', 'Correct: NoSQL offers flexibility and scale.

Why other options are incorrect: Option B: Fixed tables are relational. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('666b7f65-d4ba-5508-9c1b-c4a219396269', 'fed08569-27d1-58e6-b448-3c1b1c32965e', 'Correct: Key-value stores map keys to values.

Why other options are incorrect: Option B: Tables are relational. | Option C: Graphs are graph model. | Option D: Documents are document model.'),
('560a1e49-d65e-570c-8023-1f0dbf99d52a', '438b9c83-6f5e-53b6-b36c-6fd6c1f2d87c', 'Correct: Document DBs store documents.

Why other options are incorrect: Option B: Tables are relational. | Option C: Graphs are graph model. | Option D: Key-value is different.'),
('ace84224-02b5-56bf-8b44-cff51a18089f', '828fbe97-c869-5caf-bbd1-c731b044578a', 'Correct: Graph DBs store nodes/edges.

Why other options are incorrect: Option B: Tables are relational. | Option C: Documents are document model. | Option D: Key-value is different.'),
('944fe1dd-33de-5977-aee6-1f9bcf256afc', '10bf7bc2-aba6-5997-8ef1-d708870f3938', 'Correct: MongoDB is document-oriented.

Why other options are incorrect: Option B: Relational uses tables. | Option C: Graph DBs are different. | Option D: Key-value is different.'),
('2995d979-4233-5186-a470-a28224ff48d0', 'e709e32e-0380-5ea9-a96d-bc5a771a347a', 'Correct: Redis is key-value.

Why other options are incorrect: Option B: Document DBs store docs. | Option C: Graph DBs use nodes. | Option D: Relational uses tables.'),
('cb01850e-b338-5e0d-b14c-261646396020', '5d0403ce-b687-5533-9a8a-363f61f7d462', 'Correct: NoSQL offers schema flexibility.

Why other options are incorrect: Option B: Tabular is relational. | Option C: NoSQL is not relational. | Option D: Encryption is separate.'),
('2bf490c2-275a-5693-8b4b-f42485d21a9c', '3c1e8aff-75ba-54d6-b7aa-8b4980148c0e', 'Correct: Wide-column suits sparse data.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('08abfd1e-979c-56d0-b108-a638575c3675', '8a34eccc-4387-5fc3-ba28-bac81ec7d405', 'Correct: Graph DBs handle connected data.

Why other options are incorrect: Option B: Numeric data is general. | Option C: Images are media. | Option D: Encryption is security.'),
('297e570c-80f3-5a13-89b8-01be1c38dea5', '7b1d4a84-9898-5d65-889c-c2c1e4952f2e', 'Correct: Column-family stores group columns.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('24b9987e-2439-51ab-8c54-50c3ce30b84d', '4b2141fc-ce0a-5164-b02c-3353bb29cdab', 'Correct: Neo4j is graph-based.

Why other options are incorrect: Option B: Document DBs differ. | Option C: Relational uses tables. | Option D: Key-value is different.'),
('f246cfad-d821-5bd6-9bc6-402bc7abdd69', 'c6d7cd98-2e9d-5c52-848d-0a46fac4cd45', 'Correct: Relaxed consistency aids availability.

Why other options are incorrect: Option B: Encryption is security. | Option C: Queries remain. | Option D: Indexes remain.'),
('df384a98-c62a-58b3-ada7-a7f8be149a1d', '8e0a0d3f-c688-5d6b-82e4-61ce2d729503', 'Correct: Trade-offs favor availability.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('54f0e93c-0789-5ed2-8134-532a2f6094a9', '257e2d4d-c337-5b77-9079-eba8a2c5f652', 'Correct: Flexible schemas ease evolution.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('473fa00a-ed27-5e07-8ab6-6e6d3e8f9c7e', '4667925d-9fb9-5ef4-838b-4221e56991ba', 'Correct: NoSQL often denormalizes for speed.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('84bda960-77df-558d-83e4-86aceec2c403', '3cdf1b5b-bd10-5e77-9e1e-f0cde1e5404b', 'Correct: Normalization reduces redundancy.

Why other options are incorrect: Option B: Encryption is security. | Option C: Network speed is separate. | Option D: CPU usage is hardware.'),
('b9c7c1a7-5970-5109-bd5b-4acb32e8e67c', '399dfb51-c212-5c24-9449-7b62d518a045', 'Correct: 1NF requires atomic values.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('f1233e6f-a3a7-592d-8abe-4a252e4d9fd2', '62e9ce62-bd28-57c1-a13e-becb91074660', 'Correct: 3NF removes transitive dependencies.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('f08021d5-3bc5-5362-ba29-f76f89b322e2', '5ad6fca2-5321-52ac-96aa-c43a3c2ffd4c', 'Correct: Anomalies cause inconsistency.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('b439bd1c-600a-5e65-89fe-4f09fc0a6351', '4babfad0-2c87-544c-9360-f448c7871c19', 'Correct: Normalization reduces redundancy.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('4ae224b3-2513-5d6e-8ae0-63b734084267', '2904359e-4e74-59b0-b819-ccd189cb5e36', 'Correct: Insertion anomalies stem from redundancy.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('281549b3-9032-507d-ba45-ebcc0f9f1638', 'd2e51429-852b-505f-ae6c-74034317ad51', 'Correct: Normalization reduces anomalies.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('0eb9a051-c62e-57df-9310-bd104a7c95cd', '8febc088-8dda-550c-83a0-61d3263b83b1', 'Correct: FDs relate attributes.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('7abffda4-71b1-54c8-a5b4-6a754e9694c3', '6758846e-e593-504e-b251-6d7de5b0eb8e', 'Correct: 2NF removes partial dependencies.

Why other options are incorrect: Option B: Encryption is security. | Option C: Routes are networking. | Option D: Registers are hardware.'),
('0cd9644e-1735-5e95-bc6a-72e3d895b07d', 'aec2377d-c60c-5cdf-8e16-8378c30f664d', 'Correct: FDs describe attribute relationships.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('5d6c38b4-d5fa-514f-b9a0-c8db699689c7', '642ae116-6310-5e65-b928-516a93d576e2', 'Correct: Deletion anomalies lose data.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('74e231ab-50fe-5abc-9b03-ed16c1f30957', 'fdaf216f-7fc2-5018-b59c-51a2450549ea', 'Correct: 4NF handles multivalued dependencies.

Why other options are incorrect: Option B: 1NF handles atomicity. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('e4022e84-3717-52c9-b47c-5761441e9d1e', '2213ff31-c06a-5ad3-8ff3-7ab78a5ba184', 'Correct: Denormalization reduces joins.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('df582d36-3dc3-5376-af53-3b1960a88498', 'ba9eb0ee-1e9c-53ad-8d81-e6d0380faf9d', 'Correct: BCNF tightens determinants.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('76db095f-d166-5db8-8e56-a83a2eaec640', '1566ef2a-5a07-5825-b3cd-24cd49838b1f', 'Correct: Over-normalization increases joins.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('268651fe-e0fa-54a3-94ae-22e9e909c04d', '313b1d6c-3202-5ca2-879a-2093046ae87e', 'Correct: Warehouses support analytics.

Why other options are incorrect: Option B: Transactions are OLTP. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('943a92cc-b314-51f5-a789-fc7c4e2d886d', 'dc1d869f-600d-56c9-92ee-fc62d338dc77', 'Correct: ETL = Extract, Transform, Load.

Why other options are incorrect: Option B: Not the acronym. | Option C: Not the acronym. | Option D: Not the acronym.'),
('60e11806-467c-501c-89ff-cc2e4be3ccc7', '93befc30-3358-595c-a85a-c1851c5d9020', 'Correct: OLAP supports analytics.

Why other options are incorrect: Option B: OLTP handles transactions. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('8d914dff-65dd-5ee4-b3d8-8de4c055d2a1', 'e4730abe-ddcc-56dd-bcb0-cc93a482321e', 'Correct: Dimension tables hold attributes.

Why other options are incorrect: Option B: Measures are in fact tables. | Option C: Encryption is security. | Option D: CSS rules style.'),
('beee1b51-f706-5529-ba19-08a4ebb5750a', '96ed3954-4a7f-55f4-9a0e-cb40b92177e4', 'Correct: OLTP handles transactions.

Why other options are incorrect: Option B: OLAP handles analytics. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('c8302cff-bd89-50ea-a94c-9f3a58d029c6', '048c744b-2360-5c98-8450-2aee69811f3e', 'Correct: Data marts are warehouse subsets.

Why other options are incorrect: Option B: Routes are networking. | Option C: CSS rules style. | Option D: Registers are hardware.'),
('39ef1661-8d00-522e-b4da-88a4e249a8e2', '42a707af-6738-5d11-a545-e5d90e576ef8', 'Correct: Mining finds patterns.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('3b225a9f-e521-5f26-9f02-fe8364a0b3d7', 'c5563fdb-7255-5585-94de-64cf237661f3', 'Correct: Warehouses optimize reads.

Why other options are incorrect: Option B: Write-only is not warehouse. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('75532079-0159-559d-b649-341c69ac506a', '95355a80-ba1a-5a44-a82e-46ea6a413bcd', 'Correct: Mining discovers patterns.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('b20e28f7-489e-5173-8139-eae4e261e17b', '1d0dc1de-cae0-5d79-909c-8474d0b219f0', 'Correct: Fact tables store measures.

Why other options are incorrect: Option B: Encryption is security. | Option C: CSS rules style. | Option D: Routes are networking.'),
('d95d3953-a53f-569d-879e-477ed4068b54', '49c7fad4-210b-5771-b51e-70f391c08a8f', 'Correct: Snowflake normalizes dimensions.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('17085b70-17a1-5a6b-a4c5-4ba4bb81da9d', 'd9b4eab9-2044-5e24-be6e-03cafc79f435', 'Correct: Star schemas simplify queries.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('3de01475-bc0d-57c6-9782-e4c52e70ca60', '075c691a-a471-5f84-8613-070545f90403', 'Correct: Quality affects analytics.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('048e59d8-5e28-5a84-ae84-29ab0d256f82', 'd6d78940-2b6b-5e22-b3f7-a8c92e13d23f', 'Correct: Incremental ETL saves time.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('fdabf1d7-afd8-5265-8f45-ac925db91475', 'f944e257-dd81-5ea2-9828-1db496bae712', 'Correct: Transactions are atomic.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('4609a868-2ec5-55af-8708-c1d6953854b0', '5f3fc3f9-b45f-5442-ab37-e09dfafec003', 'Correct: ACID = Atomicity, Consistency, Isolation, Durability.

Why other options are incorrect: Option B: Not the acronym. | Option C: Not the acronym. | Option D: Not the acronym.'),
('741547f4-1157-53b6-b60a-04a9a713d93e', 'd6d1f799-8427-5493-b746-15b47398f405', 'Correct: Commit persists changes.

Why other options are incorrect: Option B: Changes are permanent. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('acf38b05-aebc-586a-977b-65a420134afe', '178f7d84-9d71-5ad3-9ca0-effbd83ecfd1', 'Correct: Savepoints enable partial rollback.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('6a333a5b-1c19-5189-bc7a-701f4a80982c', '2053459e-5e13-5f4d-b919-ad260bf511c7', 'Correct: Transactions are work units.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('ddc6e471-239c-5eb2-9eb2-05b869e6f667', '20c4a107-d0c6-58fd-b333-f813f1665347', 'Correct: Atomicity is all-or-nothing.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('d63d06c3-bcef-545e-949a-43891c85ab67', 'ba7236ce-a02b-5bd0-a450-d28de98a2e3a', 'Correct: Rollback reverts changes.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('676a494e-970c-5902-a854-51e26eccb432', '55f84651-3c0b-513a-bf5b-b496144881ef', 'Correct: COMMIT persists changes.

Why other options are incorrect: Option B: Rollback undoes. | Option C: Encryption is security. | Option D: Styling is CSS.'),
('eb54c835-33b4-5935-8c9b-ce694901e9a1', 'f10fd5e6-3ce0-55ee-82e5-9ab8d01a51f0', 'Correct: Durability persists committed changes.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('70ff7838-d3d8-5905-9bd2-cfe941af5f05', '09a96dcb-e4d9-5459-8e4f-3a4f8a51ddb7', 'Correct: Rollback undoes changes.

Why other options are incorrect: Option B: Encryption is security. | Option C: Styling is CSS. | Option D: Routing is networking.'),
('53d15532-1ea7-585a-8563-5bd6f13a078d', '1f8259dd-93ac-5daa-8417-5d8ff6aa186a', 'Correct: Isolation trades consistency/concurrency.

Why other options are incorrect: Option B: Encryption/styling are unrelated. | Option C: Routing/styling are unrelated. | Option D: CPU/GPU are hardware.'),
('2aed6ef2-0eff-5085-805e-9e6c21a53bc3', '3b91d152-15c4-50e0-ab6b-0974ae6ddfab', 'Correct: Isolation prevents interference.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('e5798320-0844-5688-8590-c226c6fecc67', '00dcddc1-9995-5cb9-9094-9af1a2f32563', 'Correct: Isolation levels define trade-offs.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('2f0522ae-c7dd-5445-ae73-997709b69e0e', '6c5e4c5a-89ec-59f9-81e0-c4b9f8aad91b', 'Correct: Savepoints enable partial rollback.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('e950292b-0812-5580-b1f0-75c363ae1a25', '32161283-ba23-54ee-8425-2b3d65bdd3a1', 'Correct: 2PC ensures atomic distributed commits.

Why other options are incorrect: Option B: Encryption is security. | Option C: Tables remain. | Option D: Queries remain.'),
('d1cc1225-8572-5434-b530-48f4979ce914', '9320ded8-2040-536a-a484-609c7cc34199', 'Correct: Algorithms are finite, unambiguous, terminating procedures.

Why other options are incorrect: Option A: Languages implement algorithms. | Option C: Hardware executes them. | Option D: Data types are separate.'),
('be72cb44-2ace-58ca-ba4f-c150478ea2f2', 'f29cb992-b402-56d4-bec5-065d9d2d457d', 'Correct: Data structures organise data with defined operations.

Why other options are incorrect: Option A: Programs implement structures. | Option C: Hardware is physical. | Option D: Protocols are networking.'),
('0bb061e0-c638-5e61-a663-8ca1278bd2d2', '5a1a2c43-4893-5b13-ad42-3fa894ab7503', 'Correct: O(1) = constant time.

Why other options are incorrect: Option A: That is O(n). | Option C: That is O(log n). | Option D: That is O(n²).'),
('3119068f-e2ba-5b0e-a5ab-a3b4200d80e6', '649ae88a-7bdd-5313-a6d8-07e1ce8515ea', 'Correct: Linear growth: doubling n doubles work.

Why other options are incorrect: Option B: Constant is O(1). | Option C: Quadratic is O(n²). | Option D: Exponential is O(2ⁿ).'),
('e538cf0b-daf0-5197-a667-58befd647465', 'cbc40787-a5cc-5f59-8649-81c25bad664b', 'Correct: Big-O gives an upper bound up to constants.

Why other options are incorrect: Option A: Constants are hidden. | Option C: Big-O can describe time or space. | Option D: Style is unrelated.'),
('43c962bb-8790-5c4d-a43d-7f98b97dad53', 'ffb7f515-8395-5b96-9730-ea6292038119', 'Correct: Ω gives a lower bound.

Why other options are incorrect: Option A: That is Big-O. | Option C: Θ gives tight bounds. | Option D: Not memory-specific.'),
('b8567062-82a8-58a4-9a26-e805e2ee90cb', '93b61799-785a-528c-85e0-8d604b664912', 'Correct: Θ bounds from both sides.

Why other options are incorrect: Option A: Ω is lower. | Option B: O is upper. | Option D: Θ ignores constants.'),
('74aa18b4-6d91-5a92-9bc7-65e147eb0c24', '90959ff0-6ddc-5301-999a-8cb66a9a3137', 'Correct: Best case is the most favourable input scenario.

Why other options are incorrect: Option A: Average case is typical. | Option C: Worst case is the opposite. | Option D: Memory is separate.'),
('cdef6c43-8776-55dc-92ba-2ba43b176e0e', '7bbea6d6-7b60-5a56-9b07-c729504a4a30', 'Correct: Worst case bounds the maximum work.

Why other options are incorrect: Option A: Best is separate. | Option B: Average is separate. | Option D: Constant is unrelated.'),
('9649c6a9-45f5-5d93-9c47-abcdbf20a5c3', 'a6f4ae74-776f-5eb6-aa08-23d2f8ea29af', 'Correct: Average case uses a distribution over inputs.

Why other options are incorrect: Option A: Worst case is separate. | Option C: Best is separate. | Option D: Input exists.'),
('95017248-0b60-5855-821c-580ccd99d5e5', '0e96e15e-8369-5068-902a-7df1a8f8ad29', 'Correct: Linear grows slower than quadratic.

Why other options are incorrect: Option B: Quadratic dominates. | Option C: They differ. | Option D: Both grow.'),
('7799bdca-771d-5095-a4c6-11c43fa84d2f', '97687504-bd92-5e78-b8f8-12c28d767355', 'Correct: ADTs describe interface/behaviour, hiding implementation.

Why other options are incorrect: Option A: Implementation is concrete. | Option C: Layout is implementation. | Option D: Compiler is separate.'),
('61b172e4-de0d-528e-b145-a11bc320d80b', '46a66625-12d5-57d2-9bd0-5bca81fea9ed', 'Correct: Recursion is self-reference.

Why other options are incorrect: Option B: Recursion does not require loops. | Option C: Not random. | Option D: Recursion terminates with a base case.'),
('7e00f314-9a79-5196-ac70-53c250216072', '43c9bad5-2375-53e9-988a-c534ca9f3f07', 'Correct: Invariants are preserved across iterations for proofs.

Why other options are incorrect: Option A: Variables may change. | Option C: Invariants prove termination. | Option D: Not a syntax issue.'),
('0eb98af3-abf2-5ece-846a-6b6e77b85877', '723b9059-65db-5411-a753-10cd7c36a904', 'Correct: Space complexity tracks auxiliary memory growth.

Why other options are incorrect: Option A: That is time. | Option C: Disk is storage. | Option D: Network is separate.'),
('73ab193f-1883-5955-8a5d-f7802c49fe4a', '39b19748-c726-5594-9683-7fb116405cf2', 'Correct: Asymptotics describe growth as n grows.

Why other options are incorrect: Option A: Small inputs are not the focus. | Option C: Constants are ignored. | Option D: Compiler is separate.'),
('ab95cfb0-2283-5744-b4ad-9c28e5632a02', '263bb787-392a-5d66-aee4-8ba93e6be331', 'Correct: Standard ordering: constant < logarithmic < linear < quadratic.

Why other options are incorrect: Option B: Reversed. | Option C: O(1) is slower than O(n). | Option D: O(1) is slower than O(log n).'),
('f399ab23-2fda-58ef-9e4e-884fd80c05b5', 'b6799131-0126-5f00-8dac-690dd996e5fe', 'Correct: Two nested loops over n → n².

Why other options are incorrect: Option A: One loop is O(n). | Option B: No logarithm. | Option D: Not constant.'),
('ed21ef24-3418-5e97-be55-7a9cefbd9b6f', '41ec4604-a23e-50b3-b32f-cb466b3a8138', 'Correct: Halving each step → logarithmic depth.

Why other options are incorrect: Option A: Depth is logarithmic. | Option C: Linear requires n-1 reduction. | Option D: No multiplication.'),
('c7860d71-3569-5bb9-ad19-f1187d5bd6e4', '3eaa44c3-d8ed-5491-a1e6-68085d12ba79', 'Correct: n steps at constant work = O(n).

Why other options are incorrect: Option A: Depth is n. | Option B: No halving. | Option D: No multiplication.'),
('49f8e582-52a5-50ba-9db1-0a42d37b56cf', 'ce096c53-6ea8-5417-9ced-a2adabc08d02', 'Correct: Arithmetic series formula.

Why other options are incorrect: Option A: Only last term. | Option B: Leading term only. | Option D: Logarithm unrelated.'),
('058124cf-6972-5dc3-b2ed-3194e3bbc4cc', '44c9353c-9337-5cdb-9951-8b8a125af72c', 'Correct: Two linear passes sum to O(n).

Why other options are incorrect: Option B: No nesting. | Option C: Quadratic requires nesting. | Option D: No halving.'),
('0d2bcd22-7b80-59cd-8dd2-fc2698149dd4', '6275d713-7774-5ea1-a765-6a16874cb1f8', 'Correct: Amortised spreads occasional expensive ops across many cheap ones.

Why other options are incorrect: Option A: Not best case. | Option C: Costs are averaged, not ignored. | Option D: Primarily time.'),
('d5b0947b-6769-5d7f-b10b-2fb00e92fa74', '3eccce32-b055-5967-ad55-1a4ca0ef9447', 'Correct: n log n grows slower than n².

Why other options are incorrect: Option A: Quadratic is slower. | Option C: They differ. | Option D: Both grow.'),
('cffd4293-6656-593a-bcf9-949d6829ac9b', '6912f58f-062e-50d8-afe9-21bc5660aaed', 'Correct: Case 2 of master theorem → n log n.

Why other options are incorrect: Option A: Understates. | Option B: Merge work dominates. | Option D: Overstates.'),
('984e3526-a113-5a20-8267-788794eb4a32', '76d1bee4-e343-5447-a27f-eab2f7344def', 'Correct: Quadratic doubling of n → ×4.

Why other options are incorrect: Option A: Logarithmic +1 per doubling. | Option B: Linear doubles. | Option C: n log n grows slightly more than ×2.'),
('e938292b-60aa-5c32-b51e-ab2b3989bdd6', '0ec79df3-400f-5067-b57c-af5449ecb516', 'Correct: Case 3: f(n)=n² dominates → O(n²).

Why other options are incorrect: Option A: That is case 2. | Option C: That is f(n log n). | Option D: Exponential is unrelated.'),
('ac8fc3a3-cc43-5914-92d1-4f7f2a15b8b1', 'f65bd9c3-1f93-569a-b641-5355a7a28738', 'Correct: log₂(1,048,576) = 20.

Why other options are incorrect: Option A: That is 1024 elements. | Option C: That is √n. | Option D: That is linear.'),
('a6814cfb-a3ec-5606-b679-da8a44d44711', 'bcdb277b-ed2d-5e67-b8b5-3e4d8b84400e', 'Correct: Loop invariants are the formal proof method.

Why other options are incorrect: Option A: Timing is empirical. | Option C: Random testing is incomplete. | Option D: Review does not prove correctness.'),
('26f0e016-f924-5bbd-adc3-b966bdb206c7', 'ec869da5-7123-5a17-817f-b82895b1101f', 'Correct: Worst-case bound must be honoured for guarantees.

Why other options are incorrect: Option A: Ignores quadratic blow-up. | Option C: Worst case matters. | Option D: Not constant.'),
('ebf7938a-2c97-59e6-bdf8-2f56801daa5d', '52b91305-e56f-5a5b-b75a-5733bd888f0f', 'Correct: log₂3 ≈ 1.585 > 1, so Θ(n^1.585).

Why other options are incorrect: Option A: Too low. | Option B: Merging term is smaller. | Option D: Loose upper bound.'),
('f2351374-c363-53ca-903e-98ff036234a7', 'a25ec5e5-d1ac-5c3c-943d-89f4664768a6', 'Correct: Trees are connected acyclic graphs.

Why other options are incorrect: Option A: Trees are acyclic. | Option C: Trees are connected. | Option D: Not complete.'),
('10c49bd1-19e9-58a9-b084-58a7c19ed58c', 'e272215a-dc1f-5585-9429-4dec2dce19c6', 'Correct: Root has no parent.

Why other options are incorrect: Option A: Leaves have no children. | Option C: Leftmost leaf is a leaf. | Option D: Nodes may have fewer children.'),
('f0eb7be3-eef7-535d-90a6-e88c8441c159', '4cd8a680-d607-5b59-bba9-56941bd73528', 'Correct: Leaves are childless.

Why other options are incorrect: Option A: One child is a unary node. | Option C: Two children is a full node. | Option D: Leaves usually have a parent but that is not the defining property.'),
('1fad7997-419f-507f-81f0-00b17a492d58', 'e4035279-ad3b-566a-9def-ce6711f6b2f0', 'Correct: Binary trees allow up to two children.

Why other options are incorrect: Option A: Zero to two allowed. | Option C: Zero children is allowed. | Option D: That is a general tree.'),
('dccb4f75-32ac-59b5-b9e3-948e956603c4', 'c88c547a-e9f5-552a-8964-97d395cd0d42', 'Correct: BST orders left < node < right.

Why other options are incorrect: Option A: Left is smaller. | Option C: Property holds at every node. | Option D: Values are ordered.'),
('f04b2e2e-673b-5981-8433-159a144b49d9', 'e6deed3b-bdb9-5515-b293-9e83630b7aa5', 'Correct: Inorder visits left-root-right → sorted.

Why other options are incorrect: Option A: Order is deterministic. | Option C: Reverse inorder gives descending. | Option D: Level order is different.'),
('294b00f6-45fd-58b0-86bb-691f0243341f', '474fb955-0d25-55f3-b10c-38bd47dc727d', 'Correct: Preorder = root first.

Why other options are incorrect: Option A: That is postorder. | Option C: That is inorder. | Option D: No standard traversal.'),
('599c69e0-fd6a-5f21-9ee8-a2ba9ceaaf0c', '3f1f386f-4558-5de5-915f-3bfe0e90a973', 'Correct: Postorder = children before root.

Why other options are incorrect: Option A: That is preorder. | Option C: Root is last. | Option D: All nodes visited.'),
('0d36222e-46d6-5acb-9b99-0e022530ffa1', '3c209518-24eb-50f4-b55f-1594276910da', 'Correct: BFS uses a queue for level ordering.

Why other options are incorrect: Option A: DFS uses a stack. | Option C: Recursion is DFS. | Option D: Order is deterministic.'),
('604e4730-e8e5-5259-b63a-8a989d0a81d9', '4e2a3d28-e082-5594-8e32-92ce3abfbbdf', 'Correct: Height is the longest root-to-leaf path.

Why other options are incorrect: Option A: Node count is size. | Option C: Leaves are separate. | Option D: Depth is per-node.'),
('9e16387d-e017-50d9-89ca-5c408c509a4c', '9675fef9-dca3-509f-a267-9e3059ce10cf', 'Correct: Heaps maintain parent-child order (min or max).

Why other options are incorrect: Option A: Heaps are not sorted. | Option C: Heap is not AVL. | Option D: Structure is ordered by heap property.'),
('144fc8ec-2ffa-57f6-853a-5e16b2f61604', '2bb502d4-52a6-5416-82de-d4f3631dafd5', 'Correct: Last level fills left to right.

Why other options are incorrect: Option A: Full tree allows missing children in last level. | Option C: Only perfect trees have all leaves at same depth. | Option D: Leaves exist.'),
('af5bad22-6e5c-56b9-8217-6e8ada575249', '68f2915c-3990-5c9c-a610-7b2dfc121976', 'Correct: Full means every internal node has two children.

Why other options are incorrect: Option A: Full is stricter. | Option C: Complete allows one child in last level. | Option D: Internal nodes have children.'),
('436c1be1-460d-5be0-b6b9-40bb86334771', 'c6ff83c3-f61d-5a25-b7bc-c45043c8f354', 'Correct: Balanced BST height is O(log n).

Why other options are incorrect: Option A: Not constant. | Option C: That is the unbalanced worst case. | Option D: Quadratic is unrelated.'),
('fed8eb60-b509-51f4-821f-c966baa3dbe0', '18aa8ae2-6412-5038-b831-7359932d725e', 'Correct: Skewed BST degenerates to a linked structure.

Why other options are incorrect: Option A: It is unbalanced. | Option C: Heap is a different property. | Option D: Hash is separate.'),
('a389ab9f-84ca-5f45-b85b-67cffbe0137b', '7b0ad1b4-e623-56c3-888a-0284aa189deb', 'Correct: Self-balancing trees keep height O(log n).

Why other options are incorrect: Option A: Unbalanced may be O(n). | Option C: Skewed is O(n). | Option D: Heap guarantees heap order, not BST search.'),
('37178582-c27d-5cc6-b7a5-d0738765a4a0', '409039ea-585f-5a59-9448-c8a508c14b78', 'Correct: Root depth = 0 by convention.

Why other options are incorrect: Option B: Depth of child is 1. | Option C: Root has fixed depth. | Option D: Negative depth is invalid.'),
('7cb75b78-b03b-548e-916f-afd05d62f89d', 'bc711d8a-6304-507e-bdcb-17e620153377', 'Correct: Sum of 2^i for i=0..h = 2^(h+1)-1.

Why other options are incorrect: Option A: Too small. | Option B: Too small. | Option D: Missing the last level.'),
('24210869-b769-5a97-950f-95482b3ba066', 'fe61bfe3-dd50-5e1d-a64d-d3fd63eaea0b', 'Correct: Inorder of BST gives sorted order.

Why other options are incorrect: Option A: That is insertion order. | Option C: Preorder-ish. | Option D: Not sorted.'),
('67e0c3d6-85ce-5cec-9750-09519c26ac15', 'fc7ec796-aef5-5abc-97a5-dda55bc2adb5', 'Correct: Skewed trees degrade to linked list.

Why other options are incorrect: Option A: More than one. | Option B: That is balanced. | Option D: Not quadratic.'),
('cc6272a2-8032-5f8a-acf2-47b1a2931600', '1cff0c82-757a-568d-9add-aca7dbe2b7e3', 'Correct: AVL triggers rotation when balance exceeds ±1.

Why other options are incorrect: Option A: Only when needed. | Option C: Deterministic, not time-based. | Option D: Insertions also trigger.'),
('563237a2-5eae-54c1-96d3-29a8b40072dc', 'ef0caa77-bf18-5a97-af73-16034e80c77c', 'Correct: LL case → single right rotation.

Why other options are incorrect: Option B: LR needs left-right double rotation. | Option C: Root leaf is trivial. | Option D: Empty case is not applicable.'),
('1df047ed-0d42-5765-a3b2-a857eac8660f', 'afa01a2d-c5a6-5b8e-9f9f-cce2fbbf8913', 'Correct: Minimum nodes satisfy N(h) = N(h-1) + N(h-2) + 1, giving Fibonacci growth.

Why other options are incorrect: Option A: Too small. | Option B: Not the bound. | Option D: Too slow.'),
('1735c95a-75ad-5f70-9f2a-244ca3cd2471', '5038f367-ef94-565d-81ec-fc526a1a159b', 'Correct: Min-heap stores minimum at root.

Why other options are incorrect: Option A: Last leaf may be large. | Option C: Leaves are larger than ancestors in min-heap. | Option D: It is at the root.'),
('8937aa7e-d512-5737-9924-b13c1d96c33d', '27106f89-b026-590d-a6d2-ffac141fb93a', 'Correct: Sift-down is O(log n).

Why other options are incorrect: Option B: Heap is not fully sorted. | Option C: Min is now at root after sift. | Option D: No rebuild needed.'),
('2d91d507-d01a-50f8-b7f4-3a14ca341c7b', 'a85b645e-e8db-5043-8072-9cd7dc8741da', 'Correct: Reverse inorder gives descending order.

Why other options are incorrect: Option A: Inorder is ascending. | Option B: Preorder is not sorted. | Option D: Postorder is not sorted.'),
('6da2620c-e468-5535-bec7-77f7e5bf5ed8', '03af97da-7cba-58ce-a641-7fc92d3f60eb', 'Correct: RR case → single left rotation.

Why other options are incorrect: Option A: Imbalance of +2 triggers rotation. | Option C: Rotation is at 10, not 30. | Option D: Single rotation suffices.'),
('bcc40967-da17-5cc4-b213-015a669704fa', 'c3ed7510-e3ef-522b-a47a-96a7ef3f7831', 'Correct: LR case → left at 20, right at 10.

Why other options are incorrect: Option A: Single rotation is insufficient. | Option C: That handles RR. | Option D: Imbalance exists.'),
('cdc1d617-80d1-5feb-ae0e-3ea7453ce5b7', '579f77bf-1397-5176-aacd-d1cc8e1eed76', 'Correct: Successor/predecessor preserves BST order.

Why other options are incorrect: Option A: Hole breaks the structure. | Option C: That would lose children. | Option D: No rebuild needed.'),
('84befa5b-98ea-5f01-a309-421b57629acf', 'ac1d0df5-94d8-5e2b-a313-609a73c49a9a', 'Correct: Colouring invariants bound tree height.

Why other options are incorrect: Option A: Not complete. | Option C: No caching. | Option D: Not a hash.'),
('4e193587-69c3-5247-b1c2-ce0353f89670', 'dffa69b4-df73-5c09-8613-3f84032bfc3f', 'Correct: Preorder''s first element is the root: A.

Why other options are incorrect: Option A: D is a leaf. | Option B: B is a left child. | Option D: C is a right child.'),
('4742246a-e833-5ff2-badf-d34b46362a7c', '8adb7d56-dc36-546c-9cbf-fc6946c3ead4', 'Correct: Arrays occupy contiguous memory.

Why other options are incorrect: Option A: Random would break O(1) access. | Option C: Trees are hierarchical. | Option D: Graphs are general.'),
('a7dabf48-07ec-5d80-9a1b-59acab4362b0', '33c00264-0aa7-5d1d-a1e1-ef3baaff58ae', 'Correct: Nodes hold data and pointer(s).

Why other options are incorrect: Option A: Bytes are storage units. | Option C: Blocks are OS units. | Option D: Frames are network.'),
('017f8b38-e444-5f68-8c82-9addc4709284', '2566b89c-e1db-5019-8cf4-13e6a30a8073', 'Correct: Stacks are Last-In, First-Out.

Why other options are incorrect: Option A: Queues are FIFO. | Option C: Priority queues use priority. | Option D: Not random.'),
('fea39114-3315-535e-91d9-5a0ebcee19ea', 'f970aba3-b269-5425-b860-8ff35ec1ca3b', 'Correct: Queues are First-In, First-Out.

Why other options are incorrect: Option A: Stacks are LIFO. | Option C: Priority is separate. | Option D: Not random.'),
('894fe9ca-5b34-55d9-94ce-dfcb164cf825', '5da6688b-8788-5326-bbae-b721144d2086', 'Correct: Singly linked nodes have data + next.

Why other options are incorrect: Option A: Two pointers is doubly-linked. | Option C: Nodes store data and next. | Option D: Data is required.'),
('42828554-ccef-53d4-9a05-7bf41c59cc17', '821c7fb2-786d-54fc-adc5-ad88d3e3b7ef', 'Correct: Prev pointers allow reverse traversal.

Why other options are incorrect: Option A: Doubly uses more memory. | Option C: Singly also allows O(1) append if tail known. | Option D: Neither auto-sorts.'),
('fc560e26-0ce3-589c-b27f-c376b598c1a3', 'dcf58eca-c983-5a4c-9a5a-17ea4210efd6', 'Correct: Direct address calculation gives O(1) access.

Why other options are incorrect: Option A: Unsorted arrays also have O(1). | Option C: Hashing is separate. | Option D: Arrays are not trees.'),
('b45306b8-b98d-54a4-b10d-bfad9ce2c9e5', '2f9786e0-e14e-50a8-8a5d-934ed0ee7941', 'Correct: Push adds to the top.

Why other options are incorrect: Option A: Bottom is not accessible. | Option C: No middle insertion. | Option D: Ordered insertions.'),
('d2b653e9-5869-55e6-baad-410bafdc6876', 'b01969a6-81c7-5c5f-aff9-b49d0c3f4dd5', 'Correct: Dequeue removes from the front.

Why other options are incorrect: Option B: That is not FIFO. | Option C: No middle removal. | Option D: Ordered.'),
('2da8d299-5aef-54a0-b2cf-88886312c0f8', '30a3ac71-22f7-5d4b-a245-82317498cf11', 'Correct: Deque supports both ends.

Why other options are incorrect: Option A: Also front insertions. | Option C: Supports modification. | Option D: Not a sort.'),
('b8d9828e-be6e-5499-a430-479a9dee89a5', '1ca1086e-020d-5cc2-b9c5-2a53ad9396fd', 'Correct: Circular wrap reuses freed slots.

Why other options are incorrect: Option A: Still allocates. | Option C: Sorting separate. | Option D: Encryption separate.'),
('97ef0cfa-51a9-5d37-b21f-de0946792f5e', 'b6605d07-1d29-5c70-b0f2-0470c638ce52', 'Correct: Priority determines order.

Why other options are incorrect: Option A: Not insertion order. | Option C: LIFO is stack. | Option D: FIFO is queue.'),
('eaf67983-aed1-5690-a420-20180e63e81d', '11cc23b3-349b-571b-8232-911ee1f50caf', 'Correct: Resize copies all elements.

Why other options are incorrect: Option A: More than one. | Option C: Copy is required. | Option D: All elements move.'),
('835de744-ec99-5695-92db-176ee121d75b', 'cb594940-9c42-5159-ab9a-35ac15338b34', 'Correct: Arrays arrange elements linearly.

Why other options are incorrect: Option A: Trees are hierarchical. | Option B: Graphs are general. | Option D: Heaps are tree-based.'),
('15e5df93-f3cf-57c6-b956-eb96be401892', 'd5aa5b0b-f276-5d56-8155-c5a7e572f637', 'Correct: Head insert updates a constant number of pointers.

Why other options are incorrect: Option A: No traversal needed. | Option B: Logarithmic is unrelated. | Option D: Quadratic is unrelated.'),
('712b4f66-5247-5ab5-9ede-1e196fbac956', '8a04805d-2b8b-5ade-9eea-2e270a514d59', 'Correct: Linear scan required.

Why other options are incorrect: Option A: Not random access. | Option B: No ordering assumed. | Option D: Not quadratic.'),
('da5b7b80-2ab9-5899-8248-67a98ba9e58d', '6a893c20-5931-5b3c-976a-250d008ce057', 'Correct: Trees are hierarchical (non-linear).

Why other options are incorrect: Option A: Arrays are linear. | Option B: Linked lists are linear. | Option C: Stacks are linear.'),
('838ccaa5-3658-5e69-b3a6-d73fef6a95ba', 'b7f9c14a-cc77-5e12-a4e5-f7de72451d35', 'Correct: LIFO: 3 then 2.

Why other options are incorrect: Option A: Reversed. | Option C: Wrong order. | Option D: Wrong order.'),
('345c7970-047c-5d61-9e4c-c7029e038bc7', 'f61aaa62-c0cb-512e-b532-183ffa0373e4', 'Correct: FIFO: 1 then 2.

Why other options are incorrect: Option A: That is stack. | Option B: Wrong order. | Option D: Wrong order.'),
('1cf45cc6-57e8-5f00-b33b-e3462c7dc016', '8aab2acd-06ee-53b2-a4ed-e0eb39e8b7bb', 'Correct: You must traverse to the second-to-last node.

Why other options are incorrect: Option A: Only if you have direct reference. | Option B: Logarithmic unrelated. | Option D: Not quadratic.'),
('43c8baca-02d7-54ad-b0d6-087bfafe149d', 'f919eb8b-12d2-51d8-a787-a3929e7a5a0c', 'Correct: Three pointers suffice: prev, curr, next.

Why other options are incorrect: Option A: Recursion uses O(n) stack. | Option C: Reversing is not sorting. | Option D: Rebuild is unnecessary.'),
('df644ebb-1722-59c4-9d19-ba07c6464c31', '40820ec3-ab3c-52ff-8aee-c0c209b60668', 'Correct: Modulo N wraps the index.

Why other options are incorrect: Option B: No wrap. | Option C: Division is invalid. | Option D: Doubling is invalid.'),
('c3d2b0b3-e2d2-563f-a932-0d11b8d4ba62', 'f24a314a-a13b-5db4-8739-9ae54b676a4a', 'Correct: LIFO matches undo and call stacks.

Why other options are incorrect: Option A: Level-order uses queue. | Option C: FIFO uses queue. | Option D: Priority queue.'),
('4088019e-3a7e-5eca-a4ac-5d8bcd076e11', '1c907229-d4e9-5233-9e24-fb5d881d2b51', 'Correct: FIFO suits BFS and scheduling.

Why other options are incorrect: Option A: Undo needs stack. | Option C: Recursion uses call stack. | Option D: Postfix evaluation uses stack.'),
('cf4bec44-ccc6-5a5e-9b47-a9b875ca584c', 'db2a2774-07d1-5be7-b23c-931fb4b4c25a', 'Correct: Arrays allow O(1) index access; LL requires traversal.

Why other options are incorrect: Option A: LL head insert is O(1). | Option C: LL tail delete is O(n); array is O(1). | Option D: Reverse is O(n) for both.'),
('74fe3432-01b1-511e-8ae6-56ed6a95c8f7', '74bddaa6-417c-5736-88fe-0f041a8b9ec6', 'Correct: Doubling spreads cost over many appends.

Why other options are incorrect: Option B: Not logarithmic. | Option C: Resize is O(n), amortised is O(1). | Option D: Not quadratic.'),
('25b92163-00b6-5a86-bd08-3afb13096948', '430a29b7-9653-5278-8ecc-1d69d744d2b8', 'Correct: Map gives O(1) lookup; DLL gives O(1) reorder.

Why other options are incorrect: Option A: Lookup would be O(n). | Option C: Stack has no move-to-front. | Option D: Array shifting is O(n).'),
('fc9bdaec-1479-5b0a-afab-e47634463ed9', '467e5c2c-4ea0-5180-b7a7-e72363a6f563', 'Correct: Deque supports both-ends operations in O(1).

Why other options are incorrect: Option A: No shifting. | Option C: Not logarithmic. | Option D: Not quadratic.'),
('60b46009-2966-5345-bcbe-2a4c4fb87b7d', '48140a0e-d251-54ed-9aaa-1030084e0724', 'Correct: Floyd''s tortoise/hare detects cycles in O(1) space.

Why other options are incorrect: Option A: Hash set uses O(n) space. | Option C: Recursion uses O(n) stack. | Option D: Sorting breaks the structure.'),
('a34496f5-6c5a-5732-b0f2-23ead98108c5', 'a7a295a1-a21a-59e2-b145-dfee1c768902', 'Correct: Fast moves 2× slow; when fast ends, slow is middle.

Why other options are incorrect: Option A: Recursion does not save passes. | Option C: Not a search problem. | Option D: Two traversals is not one pass.'),
('3362cb60-97ab-587e-8c23-4ae3198f60c1', 'c0d271d6-7a2a-560c-b313-5dbe0a8236d7', 'Correct: A min-tracking auxiliary stack records minimums per level.

Why other options are incorrect: Option A: Sorting breaks stack order. | Option C: A single variable loses minima on pop. | Option D: Heap does not preserve stack order.'),
('b24dcf55-1a3f-57ee-b245-133ead1f2957', '78837786-66b0-5291-b9d6-6f948fc32aab', 'Correct: Graphs are (V, E).

Why other options are incorrect: Option A: Edges matter. | Option B: Vertices matter. | Option D: Linear is a special case.'),
('5b0bcb59-210c-5682-a60e-2a9afc92cb77', 'd6eb7d92-2dca-582d-973e-322b8c650e39', 'Correct: Directed edges have orientation.

Why other options are incorrect: Option A: Undirected are bidirectional. | Option C: Vertices exist. | Option D: Cycles are optional.'),
('150037c3-e5ba-54a6-ac85-623bceb566ee', '8b1b70b6-144d-5dd0-ade2-88c60efba3df', 'Correct: Dense matrix = |V|² entries.

Why other options are incorrect: Option A: Too small. | Option B: Edges only for sparse structures. | Option D: Logarithmic unrelated.'),
('1c206d39-238d-57de-b0c7-1319004bec03', '72c3a559-045a-5bd7-a79f-dba42d0fa0b6', 'Correct: Stores each vertex and each edge once.

Why other options are incorrect: Option A: That is matrix. | Option C: Logarithmic unrelated. | Option D: Not constant.'),
('08c6b47e-96de-5000-9bd6-4cd36bf67f60', '797bf1d5-42eb-5770-9b8f-57692f241f9a', 'Correct: BFS explores by level.

Why other options are incorrect: Option A: DFS is depth-first. | Option C: Order is deterministic. | Option D: Not reverse.'),
('13ccfd67-8a46-5fcd-b778-46170e1edc74', '25150883-9350-53b0-8f93-f32e0204dab3', 'Correct: DFS is stack-based.

Why other options are incorrect: Option A: BFS uses queue. | Option C: Heap is priority. | Option D: Sets track visited only.'),
('5b82277b-89c5-5fb9-94a2-f1a265ca8ada', '31a261fc-ff1c-59d7-a0cc-b61071acef1c', 'Correct: Degree = incident edges.

Why other options are incorrect: Option B: Vertex count is |V|. | Option C: Cycles is separate. | Option D: Graph size is |V|+|E|.'),
('90bda8e1-9f75-5a90-b9e8-8207e7c5b060', '747e72db-9f3a-5ca5-b27f-3ba99902e73a', 'Correct: Paths are vertex sequences via edges.

Why other options are incorrect: Option A: Single vertex is trivial path. | Option C: Cycles are a special path. | Option D: Isolated vertex has no path.'),
('089922c0-f19f-5585-8d04-737c3c10d2e2', '8d9f9d36-e64a-5a4a-8500-42b5a88680d1', 'Correct: Cycles return to start.

Why other options are incorrect: Option A: Non-repeating is a simple path. | Option C: Cycles have edges. | Option D: Sorting is separate.'),
('ad85f1c7-aed1-514d-a74c-3c07f2c91536', '51ecda10-ca1f-5eb5-9d25-dbf28c9757cc', 'Correct: DAG = Directed Acyclic Graph.

Why other options are incorrect: Option B: Density is unrelated. | Option C: Disconnected is possible but not the acronym. | Option D: Not a real term.'),
('9c4ae446-488a-5eb8-a445-270e4cea4646', '73825451-34e7-5961-80d5-6aee34e8010d', 'Correct: Trees on n vertices have n-1 edges.

Why other options are incorrect: Option A: That creates a cycle. | Option C: Too many. | Option D: Too many.'),
('1b06ec7e-c2e9-5928-8a0b-d89080574e36', 'cbbd60c3-3a4d-5ef8-b8c8-5fa8a4035970', 'Correct: Dijkstra finds shortest paths from a source.

Why other options are incorrect: Option A: MST is Kruskal/Prim. | Option C: Max flow is separate. | Option D: Bipartite uses BFS colouring.'),
('d119f3bc-23f7-53f4-8495-ff6a8ec90a1b', 'eca997df-81a9-55b3-ae18-270fca1184e6', 'Correct: MST minimises total edge weight.

Why other options are incorrect: Option A: That is shortest path. | Option C: MST is acyclic. | Option D: MST is minimum.'),
('4bc49ea6-8e06-5c44-a104-10dfa80e89f7', 'ce6df8e5-433b-53ff-ae7d-f95fab3c74e7', 'Correct: Topological order exists for DAGs.

Why other options are incorrect: Option A: Cycles break ordering. | Option C: Completeness not required. | Option D: Weight is not required.'),
('63d370c3-a151-58ee-84e1-f77840046acd', '1aa474c1-5b55-56d6-bd45-a27f86d4996d', 'Correct: Bipartite graphs are 2-colourable.

Why other options are incorrect: Option A: Odd cycles prevent 1-colouring. | Option C: 2 is sufficient. | Option D: V is worst case.'),
('6b98c583-3463-5943-9581-3e8132ed9e19', '1b34ebab-97dd-5e93-a79b-665a88c53bcc', 'Correct: Each vertex connects to n-1 others; divide by 2.

Why other options are incorrect: Option A: Too few. | Option B: That is tree edges. | Option D: That doubles the count.'),
('58419fd1-8b12-5f4d-a9b4-903962f090f8', 'aad16f5f-6b60-5128-a29b-31622c3ef312', 'Correct: Connected components are maximal reachable groups.

Why other options are incorrect: Option A: Single vertex is trivial component. | Option C: Edges connect vertices. | Option D: Cycles are paths, not components.'),
('74dbb880-abec-5591-9865-34c90e40d5c7', 'eccb37aa-71c3-50d7-9068-87eddb7a5c60', 'Correct: Visits every vertex once and every edge once.

Why other options are incorrect: Option A: Misses edges. | Option B: Misses vertices. | Option D: Matrix-based BFS is O(V²).'),
('f885dc1f-8761-5053-a5f0-81bd41765585', '6e9508b6-eb96-532d-863b-01a1b6cb5ed1', 'Correct: Scanning each row is O(V) per vertex → O(V²).

Why other options are incorrect: Option A: Missing edge scans. | Option B: Matrix forces full scan. | Option C: That is the list-based bound.'),
('d97e1e97-be8c-51f0-a669-4763b44b51d1', '60ff12b2-f855-5768-b60b-42990a72baeb', 'Correct: Negative edges invalidate the visited-finalisation property.

Why other options are incorrect: Option A: Speed is not the issue. | Option C: List vs matrix is orthogonal. | Option D: Directed graphs are supported.'),
('5d222e63-ff0a-509d-b8eb-62b8df7809f3', '4028379c-4257-515d-a4f7-48322f77bcb4', 'Correct: V-1 passes over all E edges.

Why other options are incorrect: Option A: Too fast. | Option B: That is Dijkstra with heap. | Option D: Only for dense matrices.'),
('4d4a1a11-4a43-5f93-b2b5-b294b70ab9aa', '8cd653a3-4023-5e83-a628-a699f67de8dc', 'Correct: Sort edges, use union-find to avoid cycles.

Why other options are incorrect: Option B: DFS alone is insufficient. | Option C: BFS alone is insufficient. | Option D: Sorting vertices is not Kruskal.'),
('0fa054c0-d60c-5b58-a4f1-bf64560998a9', '7de5c1a3-41c1-5099-b2ae-ceeed48a600e', 'Correct: Topo order is reverse DFS finishing order.

Why other options are incorrect: Option B: Preorder is not topo. | Option C: Inorder is binary trees. | Option D: Level order is BFS.'),
('1523c760-5807-5c6b-bb3f-2c66e03b79b3', 'f5635d11-dbd4-5bcf-b060-78f55426088d', 'Correct: BFS 2-colouring detects odd cycles.

Why other options are incorrect: Option A: Dijkstra is shortest paths. | Option C: Sorting edges is unrelated. | Option D: MST does not test bipartiteness.'),
('77d8935d-0b36-5861-9f30-d7e05e1e18a1', 'bf4d6692-d2e2-5b82-94c8-afe410ef29a8', 'Correct: Prim extends tree by cheapest incident edge.

Why other options are incorrect: Option A: That is Kruskal. | Option C: Reverse-delete is a different algorithm. | Option D: Start is arbitrary.'),
('96fb47ae-9252-5c98-8a62-4a4908766dae', 'd09ba755-d97f-5390-b456-6c529333f894', 'Correct: One BFS/DFS per component visits all vertices and edges.

Why other options are incorrect: Option A: Edge cost omitted. | Option B: Vertex cost omitted. | Option D: Matrix bound.'),
('43fe512b-7ae9-5c0c-80fa-ba42f7040e90', '0746c23e-8259-5df2-890e-bd57dd4aead7', 'Correct: Cycle property: the heaviest edge is ≥ non-tree edge.

Why other options are incorrect: Option A: Not always equal. | Option C: Cycle property is meaningful. | Option D: No automatic removal.'),
('2867861f-1f9f-5920-928d-abacd4626eef', '4266c72e-1369-5d9a-a483-d193c1e36f91', 'Correct: Heap operations add log V per vertex/edge.

Why other options are incorrect: Option A: Too fast for typical graphs. | Option C: Overstates. | Option D: Quadratic in E.'),
('7fdef571-d496-57c9-b7f2-6a1281086e16', 'edd73115-300f-5d90-b129-fa60a8285dfa', 'Correct: First pass finishes order; second on transpose identifies SCCs.

Why other options are incorrect: Option A: One pass is insufficient. | Option C: Sorting is separate. | Option D: Union-find is for Kruskal.'),
('6f2eed36-2d34-5273-99a3-8875fd440943', '5b1e3913-0433-5811-8ed7-872b3ec8f6f0', 'Correct: Articulation points are cut vertices.

Why other options are incorrect: Option A: Removal disconnects. | Option C: Edges remain. | Option D: Weights unaffected.'),
('37862511-0372-56b0-a2e9-3780f3be950a', '9888dfd5-22ed-5c80-be5b-b7a5760e40f8', 'Correct: Back edges to grey nodes indicate cycles.

Why other options are incorrect: Option A: Visited alone cannot distinguish forward from back edges. | Option C: Sorting does not detect cycles. | Option D: Union-find is for undirected.'),
('18da1fef-79c9-5589-b3d6-51d2759eab26', 'd584024a-6cc1-5d14-990f-c271af0183f7', 'Correct: Adjacent swaps bubble large values to the end.

Why other options are incorrect: Option A: That is merge/quick. | Option C: That is counting sort. | Option D: That is radix sort.'),
('11bce05a-b835-5a6d-b805-edaf39e14cdb', '74520236-de53-57f1-9119-4d0306211477', 'Correct: Finds min of unsorted part and swaps.

Why other options are incorrect: Option B: Merge sort splits. | Option C: Bubble swaps adjacent. | Option D: Quick partitions.'),
('1d453925-837b-5a48-a447-c449bfa7a13d', '44111d41-fe57-5d09-9d38-da5ca1e5bbba', 'Correct: Insert each element into the growing sorted prefix.

Why other options are incorrect: Option A: Recursive halves is merge sort. | Option C: Partition is quick sort. | Option D: Heap sort builds a heap.'),
('f10c6d76-4b1a-507d-80ee-65e98ce4c38d', '067036e5-83a5-5d8d-a0f8-0281a1457167', 'Correct: Split, sort recursively, merge.

Why other options are incorrect: Option B: That is selection sort. | Option C: Bubble sort does not split. | Option D: Hashing is not sorting.'),
('efc60307-5094-5254-a6ac-8965fed71240', '519adcd1-038d-53c7-8097-3a3c7b99d170', 'Correct: Partitioning places pivot and recurses.

Why other options are incorrect: Option A: Merging is merge sort. | Option C: Heap sort builds heap. | Option D: Radix counts digits.'),
('8c121202-bec1-550f-b7a7-a5796cf733a6', 'c8968d20-f6c4-5a1d-aa3e-0d0e23e9dbca', 'Correct: Heap sort builds and uses a binary heap.

Why other options are incorrect: Option A: Queue is not used. | Option C: Stack is not used. | Option D: Hashing is separate.'),
('d876c358-f318-51b6-8431-8526fd0d1f20', '60bff0de-26ce-57f8-b83e-f1c06fdbc485', 'Correct: Counting sort requires small integer keys.

Why other options are incorrect: Option A: Strings need radix. | Option C: Floats require comparison. | Option D: Randomness is fine but range is key.'),
('6b4731d0-872d-5af3-8749-c645735a6926', '7de25158-fc25-5a52-a1ad-f96404a20e95', 'Correct: Stability preserves the order of equal elements.

Why other options are incorrect: Option A: Stability is orthogonal to complexity. | Option C: Recursion is separate. | Option D: In-place is orthogonal.'),
('ae642a4d-973a-5268-a4e0-50fd360acf72', '531aef3f-4133-5e56-bc53-dac8afec91fe', 'Correct: In-place means bounded auxiliary memory.

Why other options are incorrect: Option B: Extra memory is minimised. | Option C: Some memory is used. | Option D: Registers are not the only memory.'),
('38dda688-77c1-56bc-a5aa-19f523a131b5', 'faf59924-8a0c-5d9e-ba8c-e43148b685c0', 'Correct: Merge sort compares keys.

Why other options are incorrect: Option A: Counting is not comparison-based. | Option B: Radix distributes on digits. | Option D: Bucket uses distribution.'),
('91e15bf6-8550-519d-90b4-bc1b117a5d20', '30628ef1-50c1-5c07-9cc1-c2c9ae8d0af9', 'Correct: Decision-tree argument gives Ω(n log n).

Why other options are incorrect: Option A: Too weak. | Option C: Upper bounds of some sorts. | Option D: Exponential is not the bound.'),
('6a420189-1cfb-5070-a44d-b9d58cf9ddc7', '4166da37-a253-5a6a-bee7-6bfc83fc7853', 'Correct: Insertion sort runs near O(n) on nearly sorted data.

Why other options are incorrect: Option A: Always O(n²). | Option C: O(n log n) regardless. | Option D: Bad pivots are slow.'),
('434e0554-4581-5ab6-ba10-d43f22ff52e7', '392ca150-3a50-544b-951d-2d9a0db6efb8', 'Correct: Selection sort always scans the full suffix.

Why other options are incorrect: Option A: Adaptive on nearly sorted. | Option B: Adaptive with early exit. | Option D: Merge sort is not adaptive.'),
('d9d9b0fd-be4b-53cc-9188-b8bde0d96ae9', '73301d50-cf1d-5718-8f1a-cbc11473bebf', 'Correct: Bad pivots cause quadratic time.

Why other options are incorrect: Option A: Too fast. | Option B: Best/average. | Option D: Exponential is not the bound.'),
('c1db4cb6-ce22-57f8-ac02-e09205abc9fc', '3bde1849-dab9-5036-b4aa-66bd1d1d4b50', 'Correct: Adjacent-swap passes = O(n²).

Why other options are incorrect: Option A: Best case with early exit. | Option B: Not n log n. | Option D: Not exponential.'),
('c8a63b56-4e63-5f0a-94ea-485a59a2a30d', 'f91133ed-ae93-53b0-b140-ee363ef37fba', 'Correct: Merge requires O(n) extra space; runtime O(n log n).

Why other options are incorrect: Option B: Quadratic in time. | Option C: Merge needs auxiliary buffer. | Option D: Faster bound is wrong.'),
('6d6d60a2-5ae9-536a-8985-987c4a8f394e', 'caaf1e71-a99b-50e9-b0f3-b4930af6a655', 'Correct: Quick sort is typically not stable.

Why other options are incorrect: Option A: Merge sort is stable. | Option B: Insertion is stable. | Option D: Bubble is stable.'),
('043bdbca-f5b8-5ed5-b218-d6b8a1e1e487', 'b00209b3-5623-5504-a8a2-838095cecf32', 'Correct: Quicksort sorts in place with O(log n) stack.

Why other options are incorrect: Option A: Merge needs O(n) buffer. | Option C: Counting needs extra array. | Option D: Radix needs buckets.'),
('6837387d-90cb-5bcb-9c03-57269279cdfc', 'c9b29ecb-4c3b-5f60-9e37-ca82fe835526', 'Correct: Heap build + extractions are O(n log n) with O(1) space.

Why other options are incorrect: Option B: Heap sort uses O(1) extra space. | Option C: Better bound available. | Option D: Too fast.'),
('56b06b7f-3fbc-5684-973d-b5fa5d899787', '982454d6-f4b6-5d63-947c-12b859088ad2', 'Correct: d passes over n keys with k buckets.

Why other options are incorrect: Option A: Too fast. | Option C: Quadratic is too slow. | Option D: Comparison bound does not apply.'),
('3732d792-d862-5bc3-866c-d42edeffbbae', '2d128191-ff67-56bc-b624-f8946454f236', 'Correct: Needs an auxiliary count array of size k.

Why other options are incorrect: Option A: Counting can be stable. | Option C: It avoids comparisons. | Option D: Counting is not in-place.'),
('47600f48-a909-588d-84d3-3b0596bfdb0a', 'beb1b106-54a9-55fb-9f09-5416b49d8bc3', 'Correct: Merge sort is stable and O(n log n) worst case.

Why other options are incorrect: Option A: Quicksort is usually faster in practice. | Option C: Merge needs more memory. | Option D: Insertion is used for tiny inputs.'),
('8b2162b2-906e-5f67-ba66-cb0403ffe4d5', '9bf45685-a261-5f75-80c6-a086a5b89ab9', 'Correct: Random pivots give expected O(n log n).

Why other options are incorrect: Option A: Too fast. | Option C: Deterministic worst; expected is n log n. | Option D: Not exponential.'),
('a1273c9d-07f9-52b7-9219-2e1072bda85e', '32ee5dcd-0406-5d96-9645-88bf9ddd5c0f', 'Correct: Decision tree with n! leaves → height ≥ log(n!).

Why other options are incorrect: Option A: Not a counterexample. | Option C: Amortisation is for other bounds. | Option D: Empirical, not proof.'),
('59a2bc11-6d34-5947-9fe5-f093b451acc0', '9eaaa6b0-7042-5b56-8e78-4275e61bf323', 'Correct: External sort uses disk for out-of-core data.

Why other options are incorrect: Option A: In-memory sorts suffice. | Option C: Memory size is the driver. | Option D: Encryption is separate.'),
('04cc3695-04f3-5d21-8d43-6fca9bd73335', '5677e0d4-b74c-532e-a217-933d7393db8e', 'Correct: Timsort uses natural runs (insertion) then merges.

Why other options are incorrect: Option A: Not counting/radix. | Option C: Not quick/heap. | Option D: Not bubble.'),
('2bc5ec1f-8ddf-53b0-9ef4-54fc6fe57b5b', '7c957307-df8d-5215-bfe5-eed43dc9f36c', 'Correct: Merge sort guarantees O(n log n); others are O(n²).

Why other options are incorrect: Option A: Bubble worst is O(n²). | Option B: Selection is always O(n²). | Option D: Insertion worst is O(n²).'),
('dae113ff-d8ce-57ca-a674-c98ad753adaa', 'c3eeb041-166c-5199-b7f9-a39a157a14dc', 'Correct: One swap per position → O(n) swaps.

Why other options are incorrect: Option B: Not logarithmic. | Option C: Comparisons are O(n²), swaps O(n). | Option D: More than one swap.'),
('93995e81-2c63-5596-ac97-1d48ad04692b', '63f47459-8ea6-5cac-a0c2-6a3324c94a98', 'Correct: In-place partitioning and cache-friendly access make it faster in practice.

Why other options are incorrect: Option B: Quicksort is typically unstable. | Option C: Quicksort worst is worse. | Option D: Simplicity is not the reason.'),
('d7fa73a6-7fc9-58bb-83b1-91bfd87ff60e', '9c9aa7c1-90fb-5393-804d-90c48c839f5c', 'Correct: Three-way partition isolates equals, speeding up on duplicates.

Why other options are incorrect: Option A: Standard partition suffices. | Option C: Two-value arrays are a special case. | Option D: Many duplicates is the broader case.'),
('40cac9c9-44e6-51b0-9622-0423106c4da0', '8b81f974-0e7a-5797-88ca-e6d41e70e121', 'Correct: Merge sort is stable and worst-case O(n log n).

Why other options are incorrect: Option A: Quicksort is unstable, O(n²) worst. | Option B: Heapsort is unstable. | Option D: Introsort uses quicksort and is typically unstable.'),
('24cdc160-828d-5695-b92a-4722a07d1e27', 'faf40a67-212d-59bd-87c4-fb8c2fe50004', 'Correct: Hash functions produce an index into the table.

Why other options are incorrect: Option B: Not a node. | Option C: Not a file path. | Option D: Not boolean.'),
('69759889-2a0b-5637-916d-65b29f3d918f', '7ab77f49-e39b-59b0-a944-58335a0425fe', 'Correct: Collisions happen when distinct keys map to the same slot.

Why other options are incorrect: Option B: Missing keys are separate. | Option C: Empty table has no collisions. | Option D: Sign is not the issue.'),
('b75280a8-efb7-57f5-9439-ab95123bd834', '222b91a4-eab1-5a85-b774-8bf055782187', 'Correct: Load factor α = n/m (entries / buckets).

Why other options are incorrect: Option A: Bucket count alone. | Option C: Collisions are a subset. | Option D: Key count alone.'),
('8ab39c29-1209-5ca5-a7dc-4bee05731af4', '56cc9c88-e92a-554e-94b2-e8117e5767d1', 'Correct: Collisions form a chain at each bucket.

Why other options are incorrect: Option B: Rehashing is separate. | Option C: Not typical. | Option D: Deleting entries would lose data.'),
('42770958-6e5d-5d16-bd00-5b06fde1938c', '30e6db29-e80c-55d7-876e-f94ca5e9c2bd', 'Correct: Open addressing probes alternative slots.

Why other options are incorrect: Option B: Data would be lost. | Option C: Single table with probing. | Option D: Insertion should succeed.'),
('9002f8f2-8f8b-5d25-a63e-54bba19ada30', 'dae40252-3e57-55ee-a47d-5e69cf02ffb8', 'Correct: Linear probing steps one slot at a time.

Why other options are incorrect: Option A: Randomness would prevent retrieval. | Option C: Quadratic probing. | Option D: Double hashing.'),
('88f49224-7111-5671-a76b-afcd5f615fd7', '08a6d170-9864-590e-9228-3aed41153341', 'Correct: Steps are i², avoiding primary clustering.

Why other options are incorrect: Option A: Linear is separate. | Option C: Not exponential. | Option D: Random is separate.'),
('e0d74cfd-4c74-59b9-b7c7-13f43e8839ab', '067246fa-755f-55de-b6d8-1594989c4b2b', 'Correct: Step size comes from a second hash.

Why other options are incorrect: Option B: Single table. | Option C: One key per entry. | Option D: Load factor is a metric.'),
('4b61b8df-1fdd-5458-a4cd-8f61de1e343d', 'e91ed203-a11e-5fa2-8f29-1d5a20f97add', 'Correct: Uniform distribution minimises collisions.

Why other options are incorrect: Option A: All same → all collisions. | Option C: Key must be used. | Option D: Negative indices are invalid.'),
('5682ae4f-e366-54a4-ad0b-d88195e91abd', '6263d2b5-6c5c-575d-964f-c473b11cd0e3', 'Correct: Perfect hashing has no collisions for a fixed key set.

Why other options are incorrect: Option B: Perfect hash lookups are O(1). | Option C: Chaining is unnecessary. | Option D: Randomisation is separate.'),
('5b84f46f-34ff-5b3b-9c65-e59d3b27f737', 'e8a11de4-99cc-5d12-96a4-f8967ddfbbeb', 'Correct: All keys can collide into one chain.

Why other options are incorrect: Option A: Average is O(1). | Option B: Not logarithmic. | Option D: Quadratic is not the bound.'),
('2c03add7-22b6-56cc-aed8-2ca27b02d621', 'f96ebca2-eb06-5025-b87f-fc774f70b20e', 'Correct: Good distribution gives expected constant time.

Why other options are incorrect: Option B: Logarithmic is tree-based. | Option C: Linear is worst case. | Option D: Quadratic never.'),
('6aab9b0a-b579-564b-9bfd-fa65b3af7423', '4dd76a76-ca90-553d-ace6-721eca30bc15', 'Correct: High load factor increases collisions; rehash reduces it.

Why other options are incorrect: Option B: Empty table has no load. | Option C: Deletion may shrink, not trigger growth. | Option D: Rehashing is threshold-driven.'),
('7988d4f3-9adc-5b23-ae76-fa59739372e3', 'e81f269d-29d0-55be-b4eb-59c456c7a3e9', 'Correct: Tombstones preserve probe sequences.

Why other options are incorrect: Option A: Clearing breaks lookups. | Option C: Rehash is unnecessary. | Option D: Deletion must be handled.'),
('7bd4b15b-7184-557c-8a68-63b63fc7c987', '95863c9d-8098-5f59-8749-bc2b18f12562', 'Correct: Polynomial rolling hash is standard for strings.

Why other options are incorrect: Option B: Binary search is not hashing. | Option C: FIFO is queue ordering. | Option D: Bubble sort is sorting.'),
('cbb3fbaf-ede4-5a0d-8fa6-1556e9decd52', '4df46a0f-dad0-56d6-aa5f-ff78dc19236f', 'Correct: Open addressing probes without auxiliary lists.

Why other options are incorrect: Option A: Chaining uses lists. | Option C: Random is not a strategy. | Option D: Perfect hashing needs a special table.'),
('cd99b8cf-5017-518c-9f5a-e5dd23449c34', 'f7c14614-62eb-5cc1-9aa8-f6ccda99a0b0', 'Correct: Clustering is consecutive occupied slots.

Why other options are incorrect: Option B: Sorting is separate. | Option C: Encryption is separate. | Option D: Double hashing is a technique.'),
('b2880cd5-3a7c-5c03-9d88-e80cecedd205', 'ae1af6d6-f107-5618-ba90-c1fd0b6e9406', 'Correct: α = 20/10 = 2.

Why other options are incorrect: Option A: Inverted ratio. | Option B: Would need 10 entries. | Option D: All in one chain.'),
('33dcb051-1497-571a-8237-1e0a4946c2ed', 'ef339d5f-dede-55a1-a5d2-3714f2169c06', 'Correct: Around 0.7 open addressing performance degrades rapidly.

Why other options are incorrect: Option A: Very low; wasteful. | Option C: Too high; clustering worsens. | Option D: Not achievable in open addressing.'),
('11ce0cfb-ccc6-5f5b-ad4e-a7f63397d6a8', 'ed9331ce-0d27-5dc5-a43a-22f1501af497', 'Correct: Occupied runs cause long probe sequences.

Why other options are incorrect: Option A: Linear probing does not chain. | Option C: Hash quality is separate. | Option D: Double hashing does that.'),
('6f0986c2-71ff-56e7-a567-35be30303fb3', '323a6161-8baf-5908-89ad-d35e6cecb00c', 'Correct: Different keys use different step sizes, reducing runs.

Why other options are incorrect: Option B: That is chaining. | Option C: Double hashing uses two functions. | Option D: Collisions are still possible.'),
('6b761005-778b-5d61-9c74-d1319d396854', '646c27f7-1e49-52d1-ba43-05eba936b3e1', 'Correct: Hash tables do not guarantee sorted order.

Why other options are incorrect: Option B: That is gained. | Option C: Arrays provide random access. | Option D: Memory is usually O(n).'),
('88c036bc-bbdb-5146-b2af-6946dfb46d17', '69750702-1248-59aa-b9f3-c63b3a25ef3a', 'Correct: Consistent hashing minimises remapping when nodes change.

Why other options are incorrect: Option A: Overkill for single node. | Option C: Not a sorting tool. | Option D: Password hashing uses cryptographic algorithms.'),
('2b18ffe1-3bf1-509a-98ae-dd7d10c924fb', '7608fc15-3c6b-5ec9-83f4-6c7d42eb9c51', 'Correct: Cuckoo hashing places each key in one of two tables.

Why other options are incorrect: Option B: Single function is separate. | Option C: Chaining is separate. | Option D: Uses two tables.'),
('aa34cf10-304a-540a-846c-f0931354dd92', '8c1eb9dc-d29a-587b-ab26-814e0ff725bb', 'Correct: Bloom filters can produce false positives, never false negatives.

Why other options are incorrect: Option B: Exactness not guaranteed. | Option C: Not sorting. | Option D: Not encryption.'),
('13678b1a-5329-579e-ba8e-c9785de0f969', 'b2855839-7511-54a5-b016-751ca27f2e8b', 'Correct: Bucket count ≈ entries, load factor near 1.

Why other options are incorrect: Option A: Load factor 10. | Option B: Load factor 2. | Option D: Excessive memory.'),
('480e336c-fff1-580b-b60f-6409b8d1238f', 'ea0539d7-e818-5932-ab91-a2a3ea27e5c9', 'Correct: Expected successful search = 1 + α.

Why other options are incorrect: Option A: Ignores chain. | Option C: That is unsuccessful search. | Option D: Missing the +1.'),
('7235c2e5-2726-5576-ab8a-2c8e6045e1d3', '229b79e1-b5bb-5024-ac14-593128e9a071', 'Correct: Random selection from a hash family prevents adversarial attacks.

Why other options are incorrect: Option A: Collisions remain possible. | Option C: Overflow is separate. | Option D: Random failures are separate.'),
('d30c1144-33e8-56e3-bba5-e38530eb8a0e', 'a16c6a18-2fcb-5a0b-a16f-9bae112b8780', 'Correct: Probe lengths grow as slots fill.

Why other options are incorrect: Option A: Insertion slows. | Option C: Resizing must be triggered manually. | Option D: Perfect hashing requires preprocessing.'),
('0457c4cb-571d-5f50-ac5a-f2e332e5eade', '05a19a8b-457b-5f6d-97ca-bdc6ed3537cb', 'Correct: Robin Hood equalises probe distances.

Why other options are incorrect: Option A: No chaining. | Option C: Single hash. | Option D: Tombstones still needed.'),
('72a0fc66-eaf9-508f-893c-daf26fc338dc', 'cd4f7ca4-5191-5728-8d0e-0cd2fec656fa', 'Correct: Bitwise AND with (m-1) = modulo when m is a power of 2.

Why other options are incorrect: Option A: Shift divides by 2. | Option C: OR is not modulo. | Option D: Multiplication is unrelated.'),
('12e6a559-517c-57ca-973d-76cc3c5fb426', '2aee2b70-f784-5ab5-9334-88bd0bee825a', 'Correct: Trees are acyclic.

Why other options are incorrect: Option A: Cycles break tree property. | Option C: Trees have many nodes. | Option D: Leaves are terminal nodes.'),
('e3ed912f-1b67-5223-afb9-cebb4b896c7f', '30d7cf85-e280-506c-9622-092fc773e446', 'Correct: BST property applies recursively.

Why other options are incorrect: Option A: Root is any key. | Option C: Keys are usually distinct. | Option D: Ordering is deterministic.'),
('b38416ab-856e-5580-81c6-5d79522f97b0', 'cf23c7a7-f417-5ed7-a182-8d17589ccab5', 'Correct: Array indices 2i+1, 2i+2 represent children.

Why other options are incorrect: Option A: Pointer-based heaps are less common. | Option C: Linked list is not standard. | Option D: Hash is unrelated.'),
('814ee0a3-7f6b-54fe-b20b-de287e462571', '5f787d97-2b30-5512-9ff9-b95d8c3c0c1e', 'Correct: Tries store characters along paths for prefix lookups.

Why other options are incorrect: Option A: Numbers can be stored but prefix search is the strength. | Option C: Not matrix. | Option D: Not graph traversal.'),
('a07052ad-46d9-57b4-8ff7-802c4a51cdc8', 'a9313277-caa5-521c-b331-378daf4b58af', 'Correct: Graphs may be cyclic; trees are acyclic.

Why other options are incorrect: Option A: Graphs have vertices. | Option C: Graphs are representable. | Option D: Trees have one root; graphs have none.'),
('d23d8ec5-7c10-508d-b286-16827cea1e20', '1639db15-d4e6-5619-a749-3061ec083571', 'Correct: Trees are hierarchical.

Why other options are incorrect: Option A: Arrays are linear. | Option B: Linked lists are linear. | Option C: Stacks are linear.'),
('a3ff6b97-30bb-5228-9524-0fc9bedde175', '979e2487-fa39-5985-aad9-36be76fd9eaf', 'Correct: Depth = edges from root.

Why other options are incorrect: Option B: That is degree. | Option C: Leaves are nodes. | Option D: Depends on position.'),
('efc72072-1dc9-57f9-866e-4c7e3a2d2190', '008150fb-b5d6-531b-b69c-99300bc7d6f6', 'Correct: AVL maintains balance via rotations.

Why other options are incorrect: Option A: Not a list. | Option C: Not a hash. | Option D: Not a trie.'),
('c5d3acce-18ef-53c2-a34e-277d87c9b20f', 'fbc68e4c-2149-5f07-8726-4762c6955fca', 'Correct: B-trees optimise disk I/O with high fan-out.

Why other options are incorrect: Option A: B-trees are not stacks. | Option C: Not a hash. | Option D: Not strings only.'),
('901dcf5a-ec8c-5c66-91ad-96f03d95e85d', '012ce46c-3e2d-508f-8a69-f5fb00158504', 'Correct: Red-black invariants bound height to O(log n).

Why other options are incorrect: Option A: Not constant. | Option C: Not linear. | Option D: Not quadratic.'),
('8d09d451-5450-5c76-b0c5-e0f2dcf83d19', 'a2cb3355-cc91-54e1-9d7a-0ae87a31d779', 'Correct: Heaps provide O(log n) priority operations.

Why other options are incorrect: Option A: Sorted arrays support priority too but heap is standard. | Option C: Stacks are LIFO. | Option D: Hashing is separate.'),
('1a288bb9-06c8-5d19-a3ef-417562c36f31', 'baf55f4e-06e5-594a-9083-5944f2eadff0', 'Correct: Complete trees fill level by level, left to right.

Why other options are incorrect: Option A: Deterministic. | Option C: Left to right, not right to left. | Option D: Multiple levels.'),
('3fee7118-1d60-5492-a1b2-cb23b9b56f4e', '828e3340-bc4d-5793-a1c1-a5a3da7ee438', 'Correct: Perfect tree of 7 nodes has height 2.

Why other options are incorrect: Option A: One level holds one node. | Option C: Height 3 can hold up to 15 nodes. | Option D: That is a skewed tree.'),
('5e7d72be-0242-5adc-a7c5-f7e5a87c3105', 'c4a05f9f-a288-5c8e-8323-8f64f3c5cc91', 'Correct: Zero-based: left child = 2i+1.

Why other options are incorrect: Option A: Right child would be 2i+2. | Option C: That is the right child. | Option D: That is the sibling in an array.'),
('331ba11c-f0f3-56b5-b43f-79437007a7dd', 'ee7bec47-80e1-58d2-8670-bf8e270bd787', 'Correct: Sift-up is O(log n).

Why other options are incorrect: Option A: Sorting is O(n log n). | Option C: Rebuild is O(n). | Option D: Heap property may break.'),
('67bf9239-b0bc-5087-92ae-c392df30a61a', '42070a6a-464d-5892-a097-3298779b49d2', 'Correct: Lookup follows L edges from root.

Why other options are incorrect: Option A: Not proportional to word count. | Option C: Not the product. | Option D: No comparison-based search.'),
('da2f7587-66b0-52d2-8243-8b78c0316f9d', 'a94481ae-3eac-55ff-9bf6-348edc8b9fb8', 'Correct: AVL requires |balance factor| ≤ 1.

Why other options are incorrect: Option A: Allows other values. | Option C: ±2 triggers rotation. | Option D: Bounded by 1.'),
('ec899a12-8a39-5663-aed7-617d56363535', '492c2ae0-4701-5722-8ec3-9703af977701', 'Correct: Level-order uses a queue.

Why other options are incorrect: Option A: Recursion is DFS. | Option C: Stack is DFS. | Option D: Heap is priority.'),
('5be6a8eb-2561-52b3-823f-ed16a7f9a1b2', 'c5fca660-7f20-5cd9-8976-6250b8539e0d', 'Correct: Order m bounds children to ≤ m.

Why other options are incorrect: Option B: Exactly m is too strict. | Option C: Lower bound is ⌈m/2⌉. | Option D: Internal nodes have children.'),
('acd42f62-f36f-5d48-be27-cb8650a60937', '7faa1de4-d19b-543a-863d-ff480e876a06', 'Correct: Diagonal is not a standard binary-tree traversal.

Why other options are incorrect: Option A: Standard. | Option B: Standard. | Option C: Standard.'),
('263c0a06-b905-5a7c-864b-6681383f9d96', '13e0610a-c621-5907-b255-8a1a838ccb87', 'Correct: Balancing prevents skewed degenerate trees.

Why other options are incorrect: Option A: Insertion cost is the price. | Option C: Memory use is higher. | Option D: Both iterate in order.'),
('5835208e-6118-5549-a9e0-c04205325ee3', 'f83b560d-d2eb-5870-96ae-cbb7084c8a43', 'Correct: Root replaced by last leaf; sift-down follows one path.

Why other options are incorrect: Option A: Heaps are not sorted. | Option C: Only one path is touched. | Option D: Hashing is separate.'),
('ac3a4d6c-24f6-5094-8e80-ed0450d3ca21', '36708682-89fe-552a-9e71-fb855f25cc36', 'Correct: Treap maintains BST order by key and heap order by random priority.

Why other options are incorrect: Option B: Not a hybrid of array/list. | Option C: Not stack/queue. | Option D: Not hash/bloom.'),
('1d1c0c02-1503-54dd-beb7-fd5261b9fd18', '496a5184-ae95-5e01-8ed1-07c2a0b57772', 'Correct: log₅(1000) ≈ 4.3, so height ≈ 5.

Why other options are incorrect: Option A: Too shallow. | Option C: Too deep for B-tree. | Option D: Linear height is not B-tree.'),
('41e5906d-6fcb-5c69-82a0-0306830719c3', '8742d69b-8731-5791-bd76-580e0f0a85bd', 'Correct: All suffixes → O(n²) characters in the worst case.

Why other options are incorrect: Option A: Underestimates. | Option B: Not the bound. | Option D: Exponential is loose.'),
('c7e057f4-edc6-5993-9d3e-d7d0a460c1fd', '6432ac16-ba2f-5453-a917-635ca5aa90f4', 'Correct: Segment tree splits queries across O(log n) nodes.

Why other options are incorrect: Option A: Not constant. | Option C: Brute force is linear. | Option D: Not n log n for a single query.'),
('3eca0282-5d6b-5b41-b481-08d46ef9e1e1', 'bf53c533-ccc1-5247-9602-e907ef742db7', 'Correct: Greedy picks the best local option, which is not always globally optimal.

Why other options are incorrect: Option A: Global optimisation is not guaranteed. | Option C: Choices are deterministic. | Option D: Choices are made.'),
('699b8fa8-3d68-5efb-b202-e1305009fa9f', 'ee78188c-8bdd-5ecb-a20c-c2c953f3250c', 'Correct: Splits into subproblems, solves, then merges.

Why other options are incorrect: Option A: Subproblems are core. | Option C: Not random. | Option D: Loops alone are not divide-and-conquer.'),
('044041a0-e631-548d-9eba-35052ca3d1ee', '09b1135b-2baf-5dd3-b29c-93e96407ace1', 'Correct: DP caches overlapping subproblem results.

Why other options are incorrect: Option A: Requires structure. | Option C: Multiple candidates exist. | Option D: Deterministic.'),
('4a3914c8-60af-57a4-badf-f9db834a6f30', 'c81509b2-9973-5a3b-87ad-b205978c7c35', 'Correct: Backtracking undoes choices when a branch fails.

Why other options are incorrect: Option A: Many paths are tried. | Option C: Deterministic. | Option D: Invalid moves are pruned, but the core is undo.'),
('337308f1-3375-59a6-8fe0-9fd5d3e29b1a', 'e08ad45b-5c3c-5dd4-b1d5-8fbf948f6034', 'Correct: Bounds prune branches that cannot beat the best known solution.

Why other options are incorrect: Option A: Bounds are the point. | Option C: Recursion is allowed. | Option D: Hashing is separate.'),
('73154b60-d688-5e55-8f07-90cd2de51f12', '381463de-03b5-54fa-b556-d548baaa55b7', 'Correct: Memoization caches subproblem outputs.

Why other options are incorrect: Option A: Not random. | Option C: Stores results, not just inputs. | Option D: Stores both key and result.'),
('1f82d8d6-71c7-5af9-a173-ca94a844a3e6', 'd440c85f-f544-58b6-975c-edcd509f3a0e', 'Correct: Merge sort splits and merges.

Why other options are incorrect: Option A: Greedy is for optimisation choices. | Option C: DP is separate. | Option D: Backtracking explores alternatives.'),
('a3075d45-44d7-5c04-ac74-790678bb7447', '85dc016f-3fa3-5201-82fd-1e5d23f7d8f0', 'Correct: Dijkstra greedily finalises the closest unsettled vertex.

Why other options are incorrect: Option B: Not divide-and-conquer. | Option C: Not backtracking. | Option D: Better than brute force.'),
('c213d963-80d1-5264-9b95-c0728fdb21c0', '5b4bbe3a-79c7-5bbf-af42-711bb6d0a108', 'Correct: Branch-and-bound explores optimisation search spaces.

Why other options are incorrect: Option A: Sorting uses other techniques. | Option C: String matching is separate. | Option D: Encryption is separate.'),
('f998761b-5cba-5e29-bb28-655efb96c0df', '255d5eb8-1408-5056-935d-a68ed4561806', 'Correct: Greedy makes irreversible local choices.

Why other options are incorrect: Option B: Backtracking undoes. | Option C: Greedy is deterministic. | Option D: Caching is DP.'),
('7356917d-f222-5a6e-88e1-8e00f8667c73', '8b59de8d-9ddf-591d-9df8-737b7118c4aa', 'Correct: DP has memoised recursion and iterative tabulation styles.

Why other options are incorrect: Option B: Iterative is also valid. | Option C: Recursive is also valid. | Option D: Hashing is separate.'),
('4a8c6630-bd01-5702-9f7f-d731f99970aa', '1bbdf294-be9f-587d-bf3e-2dfdab81ca97', 'Correct: Greedy correctness requires the greedy choice property.

Why other options are incorrect: Option B: Choices are deterministic. | Option C: Multiple solutions exist. | Option D: Recursion is orthogonal.'),
('b83e4d4f-0a48-534e-bc36-f4a2783aa90c', 'c54dbc5d-172c-5131-9e8e-4a48494a0309', 'Correct: 0/1 knapsack has optimal DP solution.

Why other options are incorrect: Option A: Greedy by value is not optimal. | Option B: Greedy by weight is not optimal. | Option D: Greedy fails in general.'),
('94e02be8-c408-5f81-81f4-5936d5e4fb4d', 'b58c3588-757a-5f84-97a5-b9979666d6f5', 'Correct: Fractional knapsack admits greedy by value/weight ratio.

Why other options are incorrect: Option A: 0/1 needs DP. | Option C: TSP has no simple greedy optimum. | Option D: Colouring is NP-hard.')
ON CONFLICT (question_id) DO UPDATE SET
  correct_option_id = EXCLUDED.correct_option_id,
  curated_explanation = EXCLUDED.curated_explanation;

COMMIT;
