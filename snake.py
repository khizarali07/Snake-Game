import pygame
import time
import random

# Initialize pygame
pygame.init()

# Define window size
WIDTH, HEIGHT = 600, 400
win = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("Snake Game")

# Define colors
WHITE = (255, 255, 255)
GREEN = (0, 255, 0)
RED = (213, 50, 80)
BLACK = (0, 0, 0)

# Define snake properties
snake_block = 10  # Size of snake segment
snake_speed = 15  # Snake movement speed

# Font for the score
font = pygame.font.SysFont("bahnschrift", 20)

# Function to draw the snake
def draw_snake(snake_block, snake_list):
    for segment in snake_list:
        pygame.draw.rect(win, GREEN, [segment[0], segment[1], snake_block, snake_block])

# Function to display score
def display_score(score):
    value = font.render("Score: " + str(score), True, WHITE)
    win.blit(value, [10, 10])

# Main game loop
def game_loop():
    game_over = False
    game_close = False

    # Initial position
    x, y = WIDTH // 2, HEIGHT // 2
    dx, dy = 0, 0

    # Snake body
    snake_list = []
    length_of_snake = 1

    # Food position
    food_x = random.randrange(0, WIDTH - snake_block, snake_block)
    food_y = random.randrange(0, HEIGHT - snake_block, snake_block)

    clock = pygame.time.Clock()
    
    while not game_over:
        while game_close:
            win.fill(BLACK)
            msg = font.render("You Lost! Press C to Play Again or Q to Quit", True, RED)
            win.blit(msg, [WIDTH // 6, HEIGHT // 3])
            display_score(length_of_snake - 1)
            pygame.display.update()

            for event in pygame.event.get():
                if event.type == pygame.KEYDOWN:
                    if event.key == pygame.K_q:
                        game_over = True
                        game_close = False
                    if event.key == pygame.K_c:
                        game_loop()

        # Handle events
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                game_over = True
            elif event.type == pygame.KEYDOWN:
                if event.key == pygame.K_LEFT and dx == 0:
                    dx, dy = -snake_block, 0
                elif event.key == pygame.K_RIGHT and dx == 0:
                    dx, dy = snake_block, 0
                elif event.key == pygame.K_UP and dy == 0:
                    dx, dy = 0, -snake_block
                elif event.key == pygame.K_DOWN and dy == 0:
                    dx, dy = 0, snake_block


        # Update snake position
        x += dx
        y += dy

        # Check for boundaries
        if x >= WIDTH or x < 0 or y >= HEIGHT or y < 0:
            game_close = True

        win.fill(BLACK)
        pygame.draw.rect(win, RED, [food_x, food_y, snake_block, snake_block])

        # Update snake body
        snake_head = [x, y]
        snake_list.append(snake_head)

        if len(snake_list) > length_of_snake:
            del snake_list[0]

        # Check for collision with itself
        for segment in snake_list[:-1]:
            if segment == snake_head:
                game_close = True

        draw_snake(snake_block, snake_list)
        display_score(length_of_snake - 1)

        pygame.display.update()

        # Check if food is eaten
        if x == food_x and y == food_y:
            food_x = random.randrange(0, WIDTH - snake_block, snake_block)
            food_y = random.randrange(0, HEIGHT - snake_block, snake_block)
            length_of_snake += 1

        clock.tick(snake_speed)

    pygame.quit()
    quit()

# Start the game
game_loop()
